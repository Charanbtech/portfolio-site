import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  link?: string;
}

const COVERS = 5;

// A framed project image: page-coloured slats cover it until Work.tsx reveals it,
// the photo sits slightly zoomed so it can glide inside the frame while scrolling.
const WorkImage = ({ image, alt, link }: Props) => {
  const inner = (
    <>
      <span className="work-media-zoom">
        <img
          className="work-media-img"
          src={image}
          alt={alt}
          width={1536}
          height={1024}
          loading="lazy"
          draggable={false}
        />
      </span>
      {Array.from({ length: COVERS }, (_, i) => (
        <span
          className="work-cover"
          aria-hidden="true"
          key={i}
          style={{ left: `${(i * 100) / COVERS}%`, transformOrigin: i % 2 ? "50% 100%" : "50% 0%" }}
        />
      ))}
      {link && (
        <span className="work-link">
          <span>GitHub</span>
          <MdArrowOutward aria-hidden="true" />
        </span>
      )}
    </>
  );

  return (
    <div className="work-media">
      <span className="work-media-line" aria-hidden="true" />
      <span className="work-media-shadow" aria-hidden="true" />
      {link ? (
        <a
          className="work-media-mask"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${alt ?? "Project"} on GitHub`}
          data-cursor="disable"
        >
          {inner}
        </a>
      ) : (
        <div className="work-media-mask">{inner}</div>
      )}
    </div>
  );
};

export default WorkImage;
