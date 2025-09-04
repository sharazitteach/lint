import Image from 'next/image';

export default function Page() {
  return (
    <div>
      <figure className="bg-slate-100 rounded-xl p-8 dark:bg-slate-800">
        <Image
          className="w-24 h-24 rounded-full mx-auto"
          src="/wa.jpg"
          alt="Portrait of Sarah Dayan"
          width={96}
          height={96}
        />
        <div className="pt-6 space-y-4">
          <blockquote>
            <p className="text-lg">
              “Tailwind CSS is the only framework that I&apos;ve seen scale
              on large teams. It&apos;s easy to customize, adapts to any design,
              and the build size is tiny.”
            </p>
          </blockquote>
          <figcaption>
            <div>Sadam Hussain</div>
            <div>Muslim Dictator</div>
          </figcaption>
        </div>
      </figure>
    </div>
  );
}
