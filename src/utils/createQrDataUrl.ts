import QRCode from 'qrcode'

const QR_PIXEL_SIZE = 360

/** 把登录内容画成白底二维码图片。 */
export function createQrDataUrl(value: string): Promise<string> {
  return QRCode.toDataURL(value, {
    width: QR_PIXEL_SIZE,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#222222',
      light: '#ffffff',
    },
  })
}
