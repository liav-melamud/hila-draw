export interface PreparedImage {
  /** Base64 JPEG without the data: prefix, sent to Claude. */
  base64: string
  /** Data URL for showing on screen. */
  dataUrl: string
  /** A small copy kept with the saved drawing. */
  thumbUrl: string
}

function draw(img: HTMLImageElement, max: number, quality: number): string {
  const scale = Math.min(1, max / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * scale)
  canvas.height = Math.round(img.height * scale)
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', quality)
}

/** Shrinks a photo before sending it: faster upload and cheaper, with enough detail to draw from. */
export async function prepareImage(file: File): Promise<PreparedImage> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const dataUrl = draw(img, 1024, 0.85)
    return { dataUrl, base64: dataUrl.split(',')[1], thumbUrl: draw(img, 240, 0.7) }
  } finally {
    URL.revokeObjectURL(url)
  }
}
