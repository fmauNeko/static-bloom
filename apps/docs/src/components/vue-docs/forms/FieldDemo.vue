<script setup lang="ts">
import { ref } from 'vue'
import {
  SbButton,
  SbField,
  SbFieldDescription,
  SbFieldError,
  SbFieldLabel,
  SbForm,
  SbInput,
  SbProvider,
} from '@static-bloom/vue'

const result = ref('')

function onSubmit(values: Record<string, unknown>) {
  result.value = `Registered ${String(values['alias'])} (${String(values['plate'])})`
}
</script>

<template>
  <SbProvider>
    <SbForm class="w-full max-w-md" @form-submit="onSubmit">
      <SbField name="alias" required>
        <SbFieldLabel>Street name</SbFieldLabel>
        <SbInput placeholder="Choose an alias" autocomplete="off" />
        <SbFieldDescription>Your public name on the server.</SbFieldDescription>
        <SbFieldError />
      </SbField>
      <SbField name="plate" required>
        <SbFieldLabel>License plate</SbFieldLabel>
        <SbInput placeholder="NC-7777" autocomplete="off" />
        <SbFieldError />
      </SbField>
      <SbButton type="submit" class="justify-self-start">Register vehicle</SbButton>
      <p v-if="result" role="status" class="m-0 text-sm text-success">{{ result }}</p>
    </SbForm>
  </SbProvider>
</template>
