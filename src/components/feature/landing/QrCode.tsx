"use client";

import { QRCodeSVG } from "qrcode.react";

export function QrCode({ value }: { value: string }) {
  return (
    <QRCodeSVG value={value} size={176} marginSize={2} title="QR code linking to CampusDrop" />
  );
}
