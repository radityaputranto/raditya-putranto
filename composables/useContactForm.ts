export function useContactForm() {
  const form = reactive({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const loading = ref(false)
  const success = ref(false)
  const error = ref('')

  const submitForm = async () => {
    if (loading.value) return
    loading.value = true
    error.value = ''
    success.value = false

    try {
      const result = await $fetch<{ success: boolean }>('/api/contact', {
        method: 'POST',
        body: { ...form },
      })
      if (!result?.success) throw new Error('Submission failed')

      success.value = true
      resetForm()
    } catch (e: any) {
      error.value = e?.statusCode === 429
        ? 'Too many messages. Please try again in 15 minutes.'
        : 'Could not send your message. Please try again later.'
    } finally {
      loading.value = false
    }
  }

  const resetForm = () => {
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
  }

  const isValid = computed(() => {
    return form.name.trim() && form.email.trim() && form.message.trim()
  })

  return { form, loading, success, error, submitForm, resetForm, isValid }
}
