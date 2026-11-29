import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-60 overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 sm:size-72 dark:border-zinc-700 dark:bg-zinc-800">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="288px" className="object-cover" priority />
        ) : (
          <span
            aria-hidden
            className="flex size-full items-center justify-center text-8xl font-semibold text-zinc-400"
          >
            {name.slice(0, 1)}
          </span>
        )}
      </div>
      <h1 className="mt-5 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{bio}</p>
    </header>
  );
}
