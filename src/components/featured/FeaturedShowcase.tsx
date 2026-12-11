import {
  useEffect,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
} from "react";
import "./FeaturedShowcase.css";

const projects = [
  {
    title: "Set Dapur",
    category: "Dapur custom",
    description:
      "Kabinet kayu dan bidang kerja yang luas memberi dapur tampilan hangat dan lapang.",
    image: "/kitchen-set/kitchen-set-rak-kayu-kabinet-putih-02.webp",
  },
  {
    title: "Set Kamar",
    category: "Kamar tidur",
    description:
      "Headboard panel kayu dan pencahayaan hangat menyatukan tampilan area istirahat.",
    image: "/kamarset/kamar-set-headboard-kayu-dan-meja-rias-02.webp",
  },
  {
    title: "Panel & Rak Display",
    category: "Interior hunian",
    description:
      "Panel bilah kayu dan rak berlampu menjadi aksen hangat pada ruang keluarga.",
    image: "/livingroom/ruang-keluarga-panel-tv-bilah-rak-03.webp",
  },
  {
    title: "Lemari Custom",
    category: "Penyimpanan",
    description:
      "Lemari built-in dengan pintu cermin dan meja rias yang menyatu dalam satu area.",
    image: "/lemari/lemari-putih-meja-kerja-etalase-kaca-01.webp",
  },
  {
    title: "Kabinet Bawah Tangga",
    category: "Furnitur custom",
    description:
      "Ruang di bawah tangga dimanfaatkan menjadi penyimpanan custom dengan tampilan rapi.",
    image: "/kabinet-bawahtangga-area/kabinet-bawah-tangga-rak-lampu-hangat-04.webp",
  },
] as const;

type TransitionImage = {
  id: number;
  projectIndex: number;
  originX: string;
  originY: string;
};

type RevealStyle = CSSProperties & {
  "--origin-x": string;
  "--origin-y": string;
};

export default function FeaturedShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const latestTransitionId = useRef(0);
  const [isVisible, setIsVisible] = useState(
    () =>
      typeof IntersectionObserver === "undefined" ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches),
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [transitionImage, setTransitionImage] =
    useState<TransitionImage | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !section ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const selectProject = (
    projectIndex: number,
    button: HTMLButtonElement,
  ) => {
    if (projectIndex === selectedIndex) return;

    setSelectedIndex(projectIndex);
    if (projectIndex === activeIndex) {
      latestTransitionId.current += 1;
      setTransitionImage(null);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      latestTransitionId.current += 1;
      setActiveIndex(projectIndex);
      setTransitionImage(null);
      return;
    }

    const section = sectionRef.current;
    if (!section) {
      setActiveIndex(projectIndex);
      setTransitionImage(null);
      return;
    }

    const sectionRect = section.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const originX =
      ((buttonRect.left + buttonRect.width / 2 - sectionRect.left) /
        sectionRect.width) *
      100;
    const originY =
      ((buttonRect.top + buttonRect.height / 2 - sectionRect.top) /
        sectionRect.height) *
      100;

    latestTransitionId.current += 1;
    setTransitionImage({
      id: latestTransitionId.current,
      projectIndex,
      originX: `${originX}%`,
      originY: `${originY}%`,
    });
  };

  const finishTransition = (
    event: AnimationEvent<HTMLImageElement>,
    transition: TransitionImage,
  ) => {
    if (
      event.target !== event.currentTarget ||
      event.animationName !== "featured-background-expand" ||
      transition.id !== latestTransitionId.current
    ) {
      return;
    }

    setActiveIndex(transition.projectIndex);
    setTransitionImage(null);
  };

  const incomingStyle: RevealStyle | undefined = transitionImage
    ? {
        "--origin-x": transitionImage.originX,
        "--origin-y": transitionImage.originY,
      }
    : undefined;

  return (
    <section
      className={`featured-showcase${isVisible ? " is-visible" : ""}`}
      ref={sectionRef}
      aria-labelledby="featured-showcase-title"
    >
      <div className="featured-showcase__background" aria-hidden="true">
        <img src={projects[activeIndex].image} alt="" />
        {transitionImage && (
          <img
            key={transitionImage.id}
            className="featured-showcase__incoming"
            src={projects[transitionImage.projectIndex].image}
            alt=""
            style={incomingStyle}
            onAnimationEnd={(event) =>
              finishTransition(event, transitionImage)
            }
          />
        )}
      </div>
      <div className="featured-showcase__shade" aria-hidden="true" />

      <div className="featured-showcase__content" inert={!isVisible}>
        <header className="featured-showcase__heading">
          <p>KARYA UNGGULAN</p>
          <div
            className="featured-showcase__project-copy"
            aria-live="polite"
            aria-atomic="true"
          >
            <h2 id="featured-showcase-title">
              {projects[selectedIndex].title}
            </h2>
            <div className="featured-showcase__project-info">
              <small>{projects[selectedIndex].category}</small>
              <p>{projects[selectedIndex].description}</p>
            </div>
          </div>
        </header>

        <div
          className="featured-showcase__projects"
          role="group"
          aria-label="Pilih foto unggulan"
        >
          {projects.map((project, index) => (
            <button
              className="featured-showcase__project"
              type="button"
              key={project.image}
              aria-label={`Tampilkan ${project.title} sebagai foto latar`}
              aria-pressed={selectedIndex === index}
              onClick={(event) => selectProject(index, event.currentTarget)}
            >
              <img src={project.image} alt="" loading="lazy" decoding="async" />
              <span>{project.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
