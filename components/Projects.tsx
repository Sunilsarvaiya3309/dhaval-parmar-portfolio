"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiLayers,
} from "react-icons/fi";

import image1 from "../public/profile/images/image-gallary (1).jpeg";
import image2 from "../public/profile/images/image-gallary (2).jpeg";
import image3 from "../public/profile/images/image-gallary (3).jpeg";
import image4 from "../public/profile/images/image-gallary (4).jpeg";
import image5 from "../public/profile/images/image-gallary (5).jpeg";
import image6 from "../public/profile/images/image-gallary (6).jpeg";
import image7 from "../public/profile/images/image-gallary (7).jpeg";
import image8 from "../public/profile/images/image-gallary (8).jpeg";
import image9 from "../public/profile/images/image-gallary (9).jpeg";
import image10 from "../public/profile/images/image-gallary (10).jpeg";
import image11 from "../public/profile/images/image-gallary (11).jpeg";
import image12 from "../public/profile/images/image-gallary (12).jpeg";
import image13 from "../public/profile/images/image-gallary (13).jpeg";
import image14 from "../public/profile/images/image-gallary (14).jpeg";
import image15 from "../public/profile/images/image-gallary (15).jpeg";
import image16 from "../public/profile/images/image-gallary (16).jpeg";
import image17 from "../public/profile/images/image-gallary (17).jpeg";
import image18 from "../public/profile/images/image-gallary (18).jpeg";
import image19 from "../public/profile/images/image-gallary (19).jpeg";
import image20 from "../public/profile/images/image-gallary (20).jpeg";
import image21 from "../public/profile/images/image-gallary (21).jpeg";
import image22 from "../public/profile/images/image-gallary (22).jpeg";
import image23 from "../public/profile/images/image-gallary (23).jpeg";
import image24 from "../public/profile/images/image-gallary (24).jpeg";
import image25 from "../public/profile/images/image-gallary (25).jpeg";
import image26 from "../public/profile/images/image-gallary (26).jpeg";
import image27 from "../public/profile/images/image-gallary (27).jpeg";
import image28 from "../public/profile/images/image-gallary (28).jpeg";
import image29 from "../public/profile/images/image-gallary (29).jpeg";
import image30 from "../public/profile/images/image-gallary (30).jpeg";
import image31 from "../public/profile/images/image-gallary (31).jpeg";

// ============================================================
// COLORS
// ============================================================

const ORANGE = "#FF4D00";
const BLACK = "#050505";
const CREAM = "#F5F3EE";
const GRAY = "#687386";
const BORDER = "#D9D6CF";

// ============================================================
// TYPES
// ============================================================

interface GalleryImage {
  path: any;
  title: string;
}

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  services: string[];
  gallery: GalleryImage[];
  link: string;
  featured?: boolean;
}

// ============================================================
// PROJECT DATA
// ============================================================

const projects: Project[] = [
  {
    id: "01",
    title: "Logo & Brand Identity",
    category: "Brand Identity",
    description:
      "A collection of logo concepts and visual identities created to give brands a distinctive, memorable and professional presence.",
    services: ["Logo Design", "Visual Identity", "Brand Direction"],
    gallery: [
      { path: image18, title: "Brand Identity 01" },
      { path: image19, title: "Brand Identity 02" },
      { path: image21, title: "Brand Identity 03" },
      { path: image26, title: "Brand Identity 04" },
      { path: image27, title: "Brand Identity 05" },
      { path: image29, title: "Brand Identity 06" },
      { path: image30, title: "Brand Identity 07" },
      { path: image16, title: "Brand Identity 08" },
      { path: image25, title: "Brand Identity 09" },
      { path: image23, title: "Brand Identity 10" },
    ],
    link: "#",
    featured: true,
  },

  {
    id: "02",
    title: "Social Media Design",
    category: "Content Design",
    description:
      "Creative social media visuals designed to communicate ideas clearly while maintaining a strong and consistent visual language.",
    services: ["Social Media", "Campaign Design", "Visual Content"],
    gallery: [
      { path: image1, title: "Social Media 01" },
      { path: image2, title: "Social Media 02" },
      { path: image3, title: "Social Media 03" },
      { path: image4, title: "Social Media 04" },
      { path: image5, title: "Social Media 05" },
      { path: image6, title: "Social Media 06" },
      { path: image7, title: "Social Media 07" },
      { path: image8, title: "Social Media 08" },
      { path: image9, title: "Social Media 09" },
      { path: image10, title: "Social Media 10" },
    ],
    link: "#",
  },

  {
    id: "03",
    title: "Creative Visuals",
    category: "Graphic Design",
    description:
      "Experimental visual compositions combining typography, colour and imagery to create engaging digital experiences.",
    services: ["Graphic Design", "Art Direction", "Creative Design"],
    gallery: [
      { path: image11, title: "Creative Visual 01" },
      { path: image12, title: "Creative Visual 02" },
      { path: image13, title: "Creative Visual 03" },
      { path: image14, title: "Creative Visual 04" },
      { path: image15, title: "Creative Visual 05" },
      { path: image17, title: "Creative Visual 06" },
      { path: image20, title: "Creative Visual 07" },
      { path: image22, title: "Creative Visual 08" },
      { path: image24, title: "Creative Visual 09" },
      { path: image28, title: "Creative Visual 10" },
      { path: image31, title: "Creative Visual 11" },
    ],
    link: "#",
  },
];

// ============================================================
// COMPONENT
// ============================================================

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // ==========================================================
  // OPEN GALLERY
  // ==========================================================

  const openGallery = useCallback((project: Project, index: number = 0) => {
    setSelectedProject(project);
    setSelectedImage(index);
  }, []);

  // ==========================================================
  // CLOSE GALLERY
  // ==========================================================

  const closeGallery = useCallback(() => {
    setSelectedProject(null);
    setSelectedImage(null);
  }, []);

  // ==========================================================
  // NEXT IMAGE
  // ==========================================================

  const nextImage = useCallback(() => {
    setSelectedImage((current) => {
      if (!selectedProject || current === null) {
        return current;
      }

      return current === selectedProject.gallery.length - 1 ? 0 : current + 1;
    });
  }, [selectedProject]);

  // ==========================================================
  // PREVIOUS IMAGE
  // ==========================================================

  const previousImage = useCallback(() => {
    setSelectedImage((current) => {
      if (!selectedProject || current === null) {
        return current;
      }

      return current === 0 ? selectedProject.gallery.length - 1 : current - 1;
    });
  }, [selectedProject]);

  // ==========================================================
  // LOCK BODY SCROLL WHEN GALLERY IS OPEN
  // ==========================================================

  useEffect(() => {
    if (!selectedProject) {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";

      return;
    }

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [selectedProject]);

  // ==========================================================
  // KEYBOARD CONTROLS
  // ==========================================================

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, closeGallery, nextImage, previousImage]);

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <>
      {/* ======================================================
          PROJECT SECTION
      ====================================================== */}

      <section
        id="projects"
        className="
          relative
          overflow-hidden
          py-24
          md:py-32
        "
        style={{
          backgroundColor: CREAM,
          color: BLACK,

          // Helps browser skip rendering far-away content.
          contentVisibility: "auto",

          // Prevents layout jumping with content-visibility.
          containIntrinsicSize: "3000px",
        }}
      >
        {/* ====================================================
            CONTENT
        ==================================================== */}

        <div
          className="
            relative
            z-10
            max-w-7xl
            mx-auto
            px-5
            md:px-10
          "
        >
          {/* ==================================================
              HEADER
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.1,
              margin: "0px 0px -10% 0px",
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
            className="
              grid
              lg:grid-cols-[1fr_420px]
              gap-10
              items-end
              mb-20
            "
          >
            {/* =================================================
                HEADING
            ================================================= */}

            <div>
              <div className="flex items-center gap-4 mb-7">
                <span
                  className="w-12 h-[2px]"
                  style={{
                    backgroundColor: ORANGE,
                  }}
                />

                <span
                  className="
                    text-xs
                    md:text-sm
                    uppercase
                    tracking-[0.3em]
                    font-bold
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Selected Work
                </span>
              </div>

              <h2
                className="
                  text-[clamp(4rem,10vw,9rem)]
                  font-black
                  uppercase
                  tracking-[-0.075em]
                  leading-[0.78]
                "
              >
                MY
                <br />
                <span
                  style={{
                    color: ORANGE,
                  }}
                >
                  WORK.
                </span>
              </h2>
            </div>

            {/* =================================================
                INTRO
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.1,
              }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: "easeOut",
              }}
              className="lg:pb-2"
            >
              <p
                className="
                  text-base
                  md:text-lg
                  leading-relaxed
                "
                style={{
                  color: GRAY,
                }}
              >
                A selection of visual work covering logo design, brand identity,
                social media and creative direction.
              </p>

              <div className="flex items-center gap-3 mt-7">
                <div
                  className="
                    w-10
                    h-10
                    rounded-full
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                  style={{
                    backgroundColor: BLACK,
                    color: CREAM,
                  }}
                >
                  <FiLayers />
                </div>

                <span
                  className="
                    text-xs
                    uppercase
                    tracking-[0.18em]
                    font-bold
                  "
                  style={{
                    color: GRAY,
                  }}
                >
                  Visual design portfolio
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* ==================================================
              PROJECTS
          ================================================== */}

          <div className="space-y-28 md:space-y-40">
            {projects.map((project, projectIndex) => (
              <motion.article
                key={project.id}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.05,
                  margin: "0px 0px -10% 0px",
                }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(projectIndex * 0.05, 0.1),
                  ease: "easeOut",
                }}
                className="group"
              >
                {/* =================================================
                    PROJECT HEADING
                ================================================= */}

                <div
                  className="
                    flex
                    flex-col
                    md:flex-row
                    md:items-end
                    justify-between
                    gap-6
                    mb-8
                  "
                >
                  <div className="flex items-start gap-5">
                    <span
                      className="
                        text-sm
                        font-black
                        tracking-[0.2em]
                        pt-2
                      "
                      style={{
                        color: ORANGE,
                      }}
                    >
                      {project.id}
                    </span>

                    <div>
                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-[0.25em]
                          font-bold
                          mb-2
                        "
                        style={{
                          color: GRAY,
                        }}
                      >
                        {project.category}
                      </p>

                      <h3
                        className="
                          text-3xl
                          md:text-5xl
                          font-black
                          tracking-[-0.04em]
                        "
                      >
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex
                        items-center
                        gap-2
                        text-sm
                        font-bold
                        uppercase
                        tracking-[0.15em]
                      "
                    >
                      View Project
                      <FiArrowUpRight
                        style={{
                          color: ORANGE,
                        }}
                      />
                    </a>
                  )}
                </div>

                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div
                  className="
                    grid
                    lg:grid-cols-[260px_1fr]
                    gap-8
                    mb-8
                  "
                >
                  <p
                    className="
                      text-sm
                      md:text-base
                      leading-relaxed
                    "
                    style={{
                      color: GRAY,
                    }}
                  >
                    {project.description}
                  </p>

                  <div
                    className="
                      flex
                      flex-wrap
                      gap-x-6
                      gap-y-2
                      items-center
                    "
                  >
                    {project.services.map((service) => (
                      <span
                        key={service}
                        className="
                          text-xs
                          md:text-sm
                          font-semibold
                        "
                        style={{
                          color: GRAY,
                        }}
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* =================================================
                    GALLERY
                ================================================= */}

                <div
                  className="
                    grid
                    grid-cols-2
                    lg:grid-cols-3
                    gap-3
                    md:gap-5
                  "
                >
                  {project.gallery.map((image, imageIndex) => (
                    <button
                      key={`${project.id}-${imageIndex}`}
                      type="button"
                      onClick={() => openGallery(project, imageIndex)}
                      className={`
                        group/image
                        relative
                        overflow-hidden
                        bg-[#E9E6DF]
                        text-left
                        cursor-pointer
                        touch-manipulation
                        ${imageIndex === 0 ? "col-span-2 lg:col-span-1" : ""}
                      `}
                    >
                      {/* =================================================
                          IMAGE CONTAINER
                      ================================================= */}

                      <div
                        className="
                          relative
                          aspect-[4/3]
                          overflow-hidden
                        "
                      >
                        <Image
                          src={image.path}
                          alt={`${project.title} — ${image.title}`}
                          fill
                          sizes="
                            (max-width: 768px) 50vw,
                            (max-width: 1200px) 33vw,
                            400px
                          "
                          quality={70}
                          loading="lazy"
                          decoding="async"
                          className="
                            object-cover
                            select-none
                            transition-transform
                            duration-700
                            ease-out
                            group-hover/image:scale-105
                          "
                        />

                        {/* =================================================
                            OVERLAY
                        ================================================= */}

                        <div
                          className="
                            absolute
                            inset-0
                            bg-black/0
                            group-hover/image:bg-black/20
                            transition-colors
                            duration-500
                            pointer-events-none
                          "
                        />

                        {/* =================================================
                            OPEN ICON
                        ================================================= */}

                        <div
                          className="
                            absolute
                            right-4
                            top-4
                            w-11
                            h-11
                            rounded-full
                            bg-white
                            flex
                            items-center
                            justify-center
                            opacity-0
                            translate-y-2
                            group-hover/image:opacity-100
                            group-hover/image:translate-y-0
                            transition-all
                            duration-300
                            pointer-events-none
                          "
                        >
                          <FiArrowUpRight
                            style={{
                              color: BLACK,
                            }}
                          />
                        </div>

                        {/* =================================================
                            IMAGE INFO
                        ================================================= */}

                        <div
                          className="
                            absolute
                            left-4
                            right-4
                            bottom-4
                            flex
                            items-end
                            justify-between
                            opacity-0
                            translate-y-3
                            group-hover/image:opacity-100
                            group-hover/image:translate-y-0
                            transition-all
                            duration-300
                            pointer-events-none
                          "
                        >
                          <span
                            className="
                              text-white
                              text-xs
                              uppercase
                              tracking-[0.18em]
                              font-bold
                            "
                          >
                            {image.title}
                          </span>

                          <span className="text-white text-xs">
                            {String(imageIndex + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* =================================================
                    PROJECT FOOTER
                ================================================= */}

                <div
                  className="
                    mt-6
                    flex
                    items-center
                    justify-between
                  "
                >
                  <span
                    className="
                      text-xs
                      uppercase
                      tracking-[0.2em]
                      font-bold
                    "
                    style={{
                      color: GRAY,
                    }}
                  >
                    {project.gallery.length} Visuals
                  </span>

                  <button
                    type="button"
                    onClick={() => openGallery(project)}
                    className="
                      flex
                      items-center
                      gap-2
                      text-xs
                      uppercase
                      tracking-[0.18em]
                      font-bold
                      cursor-pointer
                    "
                  >
                    Explore Gallery
                    <span
                      className="
                        w-7
                        h-7
                        rounded-full
                        flex
                        items-center
                        justify-center
                        transition-transform
                        hover:translate-x-1
                      "
                      style={{
                        backgroundColor: BLACK,
                        color: CREAM,
                      }}
                    >
                      <FiArrowUpRight />
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* ==================================================
              BOTTOM STATEMENT
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.05,
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
            className="
              mt-32
              md:mt-44
              pt-10
              border-t
            "
            style={{
              borderColor: BORDER,
            }}
          >
            <div
              className="
                flex
                flex-col
                md:flex-row
                gap-8
                justify-between
                items-start
              "
            >
              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  font-bold
                "
                style={{
                  color: ORANGE,
                }}
              >
                More than design
              </p>

              <p
                className="
                  max-w-2xl
                  text-xl
                  md:text-3xl
                  font-semibold
                  leading-tight
                  tracking-tight
                "
              >
                I create visual identities that help brands look distinctive,
                communicate clearly and stay memorable.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          FULLSCREEN GALLERY
      ========================================================= */}

      <AnimatePresence mode="wait">
        {selectedProject && selectedImage !== null && (
          <motion.div
            key="gallery-modal"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="
              fixed
              inset-0
              z-[200]
              bg-black/95
              flex
              items-center
              justify-center
              p-4
              md:p-10
            "
            onClick={closeGallery}
          >
            {/* ==================================================
                CLOSE BUTTON
            ================================================== */}

            <button
              type="button"
              onClick={closeGallery}
              className="
                absolute
                top-5
                right-5
                md:top-8
                md:right-8
                z-30
                w-12
                h-12
                rounded-full
                bg-white
                text-black
                flex
                items-center
                justify-center
                cursor-pointer
                hover:bg-[#FF4D00]
                hover:text-white
                transition-colors
              "
              aria-label="Close gallery"
            >
              <FiX className="text-xl" />
            </button>

            {/* ==================================================
                PREVIOUS BUTTON
            ================================================== */}

            {selectedProject.gallery.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previousImage();
                }}
                className="
                  absolute
                  left-4
                  md:left-8
                  top-1/2
                  -translate-y-1/2
                  z-30
                  w-12
                  h-12
                  rounded-full
                  bg-white
                  text-black
                  flex
                  items-center
                  justify-center
                  cursor-pointer
                  hover:bg-[#FF4D00]
                  hover:text-white
                  transition-colors
                "
                aria-label="Previous image"
              >
                <FiChevronLeft className="text-xl" />
              </button>
            )}

            {/* ==================================================
                MAIN IMAGE
            ================================================== */}

            <div
              className="
                relative
                max-w-6xl
                max-h-[85vh]
                flex
                flex-col
                items-center
              "
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedProject.id}-${selectedImage}`}
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.15,
                  }}
                  className="
                    relative
                    w-[90vw]
                    max-w-6xl
                    h-[70vh]
                  "
                >
                  <Image
                    src={selectedProject.gallery[selectedImage].path}
                    alt={selectedProject.gallery[selectedImage].title}
                    fill
                    priority
                    sizes="90vw"
                    quality={80}
                    className="
                      object-contain
                      select-none
                    "
                  />
                </motion.div>
              </AnimatePresence>

              {/* ==================================================
                  IMAGE INFO
              ================================================== */}

              <div className="mt-5 text-center">
                <p className="text-white text-sm font-bold">
                  {selectedProject.gallery[selectedImage].title}
                </p>

                <p className="text-white/50 text-xs mt-1">
                  {selectedImage + 1} / {selectedProject.gallery.length}
                </p>
              </div>
            </div>

            {/* ==================================================
                NEXT BUTTON
            ================================================== */}

            {selectedProject.gallery.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  nextImage();
                }}
                className="
                  absolute
                  right-4
                  md:right-8
                  top-1/2
                  -translate-y-1/2
                  z-30
                  w-12
                  h-12
                  rounded-full
                  bg-white
                  text-black
                  flex
                  items-center
                  justify-center
                  cursor-pointer
                  hover:bg-[#FF4D00]
                  hover:text-white
                  transition-colors
                "
                aria-label="Next image"
              >
                <FiChevronRight className="text-xl" />
              </button>
            )}

            {/* ==================================================
                PROJECT LABEL
            ================================================== */}

            <div
              className="
                absolute
                left-5
                bottom-5
                md:left-8
                md:bottom-8
              "
            >
              <p
                className="
                  text-[#FF4D00]
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  font-bold
                "
              >
                {selectedProject.id} / {selectedProject.category}
              </p>

              <p
                className="
                  text-white
                  text-lg
                  md:text-2xl
                  font-black
                  mt-1
                "
              >
                {selectedProject.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
