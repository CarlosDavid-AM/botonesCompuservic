import Link from "next/link"
import { FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6"

export function SocialButtons() {
  const socialLinks = [
    {
      name: "Instagram",
      url: "https://instagram.com",
      icon: FaInstagram,
      color: "from-pink-500 to-purple-600",
    },
    {
      name: "TikTok",
      url: "https://tiktok.com",
      icon: FaTiktok,
      color: "from-gray-900 to-black",
    },
    {
      name: "Twitter / X",
      url: "https://x.com",
      icon: FaXTwitter,
      color: "from-blue-400 to-blue-600",
    },
    {
      name: "YouTube",
      url: "https://youtube.com",
      icon: FaYoutube,
      color: "from-red-500 to-red-700",
    },
  ]

  return (
    <div className="flex flex-col items-center gap-12 px-6">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-balance mb-4">Sígueme en las redes</h1>
        <p className="text-lg text-muted-foreground">Conecta conmigo en mis redes sociales</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-md">
        {socialLinks.map((social) => {
          const Icon = social.icon
          return (
            <Link
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-xl p-1 transition-all duration-300 hover:scale-105"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${social.color} opacity-100 group-hover:opacity-100 transition-opacity`}
              />
              <div className="relative bg-background rounded-lg px-8 py-6 flex flex-col items-center gap-3 group-hover:bg-background/80 transition-colors">
                <Icon className="w-8 h-8 text-foreground group-hover:scale-110 transition-transform" />
                <span className="text-foreground font-semibold text-center">{social.name}</span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
