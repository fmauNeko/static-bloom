-- Static Bloom playground: one transparent WebUI page draws the HUD and every menu.
-- The page is the manifest's web_ui_page; the client creates it when the resource starts.

local MENUS = {
    { id = "static_bloom_playground_inventory", screen = "inventory", label = "Playground: inventory", key = "F2" },
    { id = "static_bloom_playground_phone", screen = "phone", label = "Playground: phone", key = "F3" },
    { id = "static_bloom_playground_jobs", screen = "jobs", label = "Playground: job board", key = "F4" },
    { id = "static_bloom_playground_character", screen = "character", label = "Playground: character", key = "F5" },
}

local page
local ready = false
local hud = { health = 72, stamina = 58, armor = 40, heat = 64, credits = 12480, zone = "Harbor Ward", wanted = 0 }

-- Anything sent before the page called Open77.ready() is dropped.
local function send(event, payload)
    if page and ready then page:send(event, payload) end
end

-- The player's own bindings, so the key hints on the page match them.
local function bindings()
    local keys = { hud = "F1" }
    for _, menu in ipairs(MENUS) do
        local bound = Open77.input and Open77.input.keyFor and Open77.input.keyFor(menu.id)
        keys[menu.screen] = bound or menu.key
    end
    return keys
end

local function sendHudState()
    send("hud:state", {
        health = hud.health,
        stamina = hud.stamina,
        armor = hud.armor,
        heat = hud.heat,
        credits = hud.credits,
        zone = hud.zone,
        wanted = hud.wanted,
        bindings = bindings(),
    })
end

local function openMenu(screen)
    if not page or not ready then return end
    -- Keyboard and cursor. Key mappings pause while the page owns input, so the page handles F1-F5.
    page:setFocus(true, true)
    send("menu:open", { screen = screen })
end

CreateThread(function()
    page = assert(WebUI.default())
    -- Follow the page's CSS cursor (a hand over buttons). Older clients have no setCursor.
    if page.setCursor then page:setCursor("css") end

    page:on("ui:ready", function()
        ready = true
        sendHudState()
        send("hud:toast", { title = "Static Bloom playground", description = "Press F2 to open the inventory.", intent = "info" })
    end)

    -- The page's close button, F1 and the open screen's own key all end here.
    page:on("menu:close", function()
        page:setFocus(false, false)
    end)

    -- Demo only: a real resource sends these to the server, which validates them.
    page:on("job:accept", function(payload)
        print(("[static_bloom_playground] contract accepted: %s"):format(tostring(payload.id)))
    end)
    page:on("job:abandon", function(payload)
        print(("[static_bloom_playground] contract abandoned: %s"):format(tostring(payload.id)))
    end)
end)

for _, menu in ipairs(MENUS) do
    local ok, reason = RegisterKeyMapping(menu.id, menu.label, menu.key, function()
        openMenu(menu.screen)
    end)
    if not ok then print(("[static_bloom_playground] key mapping %s refused: %s"):format(menu.id, tostring(reason))) end
end

-- /playground [inventory|phone|jobs|character]
RegisterCommand("playground", function(source, args)
    openMenu(args[1] or "inventory")
end, false)

-- Demo vitals: stamina recovers and cyberware heat bleeds off. One batched hud:state per change.
CreateThread(function()
    while true do
        Wait(1000)
        local changed = false
        if hud.stamina < 100 then
            hud.stamina = math.min(100, hud.stamina + 2)
            changed = true
        end
        if hud.heat > 20 then
            hud.heat = math.max(20, hud.heat - 1)
            changed = true
        end
        if changed then send("hud:state", { stamina = hud.stamina, heat = hud.heat }) end
    end
end)
