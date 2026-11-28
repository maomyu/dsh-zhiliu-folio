export class FolioError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

export function need(value, code, message) {
  if (!value) throw new FolioError(code, message)
}

export function publicError(error) {
  if (error instanceof FolioError || typeof error?.code === 'string') {
    return { code: error.code, message: String(error.message || '操作没完成。') }
  }
  return { code: 'UNAVAILABLE', message: '这一步没完成，请再试一次。' }
}
