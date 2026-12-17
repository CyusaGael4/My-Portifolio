import Image from "next/image";
import type { Project } from "../data";

const phoneScreens: Record<string, { src: string; alt: string }> = {
  turahomes: { src: "/Phone frames/Tura Homes.png", alt: "Tura Homes mobile interface screenshot" },
  kazemenu: { src: "/Phone frames/KazeMenu.png", alt: "KazeMenu mobile interface screenshot" },
  swiftbus: { src: "/Phone frames/SwiftBus.png", alt: "SwiftBus mobile interface screenshot" },
};

export default function DeviceMockups({ project }: { project: Project }) {
  const phone = phoneScreens[project.slug];

  return <div className="device-showcase">
    <div className="monitor-unit">
      <div className="monitor-frame">
        <div className="monitor-screen">
          <Image src={project.image} alt={`${project.name} desktop interface screenshot`} fill sizes="(max-width: 760px) 92vw, 75vw" />
        </div>
      </div>
      <div className="monitor-neck" aria-hidden="true" />
      <div className="monitor-base" aria-hidden="true" />
    </div>
    {phone && <div className="phone-cluster">
      <div className="phone-device">
        <span className="phone-button phone-button-top" aria-hidden="true" />
        <span className="phone-button phone-button-bottom" aria-hidden="true" />
        <div className="phone-screen">
          <Image src={phone.src} alt={phone.alt} fill sizes="(max-width: 760px) 48vw, 18vw" />
        </div>
      </div>
    </div>}
  </div>;
}
