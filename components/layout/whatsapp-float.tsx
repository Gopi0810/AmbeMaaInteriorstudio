import Image from "next/image"

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919945688349"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-400 hover:bg-green-500 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      aria-label="Contact us on WhatsApp"
    >
      <Image
        src="/whatsapp-icon.png"
        alt="WhatsApp"
        width={24}
        height={24}
      />
    </a>
  )
}
