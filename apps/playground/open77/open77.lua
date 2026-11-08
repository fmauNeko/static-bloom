resource "static_bloom_playground"
version "0.1.0"
auto_start true

web_ui_page "dist/index.html"
web_files { "dist/**" }
client_script "client.lua"

permissions { "input.actions" }
