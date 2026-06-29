import Image from "next/image"

interface UserCardProps {
  name: string | null | undefined
  email: string | null | undefined
  image: string | null | undefined
  id?: string
}

export function UserCard({ name, email, image, id }: UserCardProps) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?"

  return (
    <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          {image ? (
            <Image
              src={image}
              alt={name ?? "User avatar"}
              width={64}
              height={64}
              className="rounded-full ring-2 ring-indigo-500/40"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center ring-2 ring-indigo-500/40">
              <span className="text-white font-semibold text-lg">{initials}</span>
            </div>
          )}
          <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-slate-800 rounded-full" />
        </div>

        {/* Info */}
        <div className="min-w-0">
          <p className="text-white font-semibold text-lg truncate">{name ?? "Anonymous"}</p>
          <p className="text-slate-400 text-sm truncate">{email ?? "No email"}</p>
          {id && (
            <p className="text-slate-600 text-xs mt-1 font-mono truncate">ID: {id}</p>
          )}
        </div>
      </div>
    </div>
  )
}
