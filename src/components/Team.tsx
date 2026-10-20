import { useInView } from "react-intersection-observer";
import Image from "next/image";

interface Member {
  name: string;
  image: string;
  role?: string;
}

const Team = ({
  title,
  content,
  id,
  members
}: {
  title: string;
  content: string;
  id: string;
  members: Array<Member>;
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section
      className="bg-stone-800 px-4 lg:px-0"
      id={id}
    >
      <article
        className="container mx-auto py-12 md:py-16 lg:py-24 xl:py-32"
        ref={ref}
      >
        <h2
          className={`
            font-serif text-indigo-400 text-2xl md:text-4xl pb-4
            ${inView ? 'opacity-1 translate-y-0' : 'opacity-0 translate-y-6'}
            transform transition delay-200 duration-1000 ease-in-out
          `}
        >
          {title}
        </h2>
        {content && (
          <p
            className={`
              text-stone-400 font-light text-lg md:leading-relaxed max-w-2xl
              ${inView ? 'opacity-1 translate-y-0' : 'opacity-0 translate-y-6'}
              transform transition delay-200 duration-1000 ease-in-out
            `}
          >
            {content}
          </p>
        )}
        {members.length > 0 && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 lg:mt-16">
            {members.map((member, index) => (
              <li
                key={index}
                className={`
                  ${inView ? 'opacity-1 translate-y-0' : 'opacity-0 translate-y-6'}
                  transform transition duration-1000 ease-in-out
                `}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-700">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="font-serif text-white text-xl mt-5">
                  {member.name}
                </h3>
                {member.role && (
                  <p className="text-sm uppercase tracking-widest font-medium text-stone-400 mt-2">
                    {member.role}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </article>
    </section>
  );
};

export default Team;
