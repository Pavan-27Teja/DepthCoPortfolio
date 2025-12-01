"use strict";
import { projects } from "../data/projects.js";
import { count, renderArrow } from "../components/common.js";

const projectSideCards = () => {
  return `<div class="space-y-32">${projects
    .map(
      (item, i) => `<div class="grid lg:grid-cols-2 lg:gap-0 gap-4">
            <div id=${i} class="side-card view-light-box-trigger relative overflow-hidden aspect-[16/12] rad ${
        i % 2 === 0 ? "lg:order-1 origin-left" : "lg:order-2 origin-right"
      }">
              <img loading="lazy" src=${
                item.image
              } class="project-image object-cover scale-120" alt="${
        item.title
      }" />
            </div>

            <div class="flex flex-col justify-center ${
              i % 2 === 0 ? "lg:order-2 lg:ml-16" : "lg:order-1 lg:mr-16"
            }">
              <div class="lg:space-y-8 space-y-4">
                <div class="flex flex-wrap justify-query lg:gap-12 gap-4 tools ${
                  i % 2 === 0 ? "lg:-rotate-6" : "lg:rotate-6"
                }">
                  ${item.tools
                    .map(
                      (
                        img
                      ) => `<div class="border border-[var(--text-primary)] rad p-4">
                    <img src="./images/tools/${img.toLowerCase()}.svg" loading="lazy" class="grayscale size-7" alt="${img.toLowerCase()}" />
                  </div>`
                    )
                    .join("")}
                </div>

                <div class="flex flex-col items-query lg:gap-8 gap-4 title ${
                  i % 2 === 0 ? "lg:-rotate-3" : "lg:rotate-3"
                }">
                  <h1 class="line-clamp-2 text-7xl font-medium text-query">
                    ${item.title}
                  </h1>

                  <div class="magnetic">
                    ${
                      item.link
                        ? `
                      <a href=${item.link} target="_blank">
                        <button class="button-outline text-2xl group">
                      Visit Site
                      ${renderArrow()}
                      </button></a>
                      `
                        : ``
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>`
    )
    .join("")}</div>`;
};

const projectCards = ({ threeCols } = { threeCols: false }) => {
  return `<div class="grid lg:grid-cols-2 gap-y-16 gap-x-8 ${
    threeCols ? "2xl:grid-cols-3" : ""
  }">${projects
    .map(
      (item, i) => `<div class="space-y-4 relative group block ${
        threeCols ? "" : item.cols === 1 ? "lg:col-span-1" : "lg:col-span-2"
      }">
          <div
            class="relative view-light-box-trigger overflow-hidden group aspect-[16/12] rad ${
              threeCols ? "" : item.cols === 1 ? "" : "lg:aspect-[16/10]"
            }"
            id=${i}
          >
            <img
              src=${item.image}
              alt=${item.title}
              class="project-image scale-125 object-cover size-full"
              sizes="(max-width: 768px) 99vw, 75vw"
              loading="lazy"
            />
          </div>

          <div class="flex lg:justify-between justify-center items-center gap-8 text-3xl px-8">
            <h1 class="count-title">${count(i)}</h1>
            <h1 class="line-clamp-1">${item.title}</h1>
          </div>
        </div>`
    )
    .join("")}</div>`;
};

const projectList = () => {
  return `<div>
  ${projects
    .map(
      (item, i) => `
    <div
      class="border-t border-b first:border-t-[1.5px] last:border-b-[1.5px] border-[var(--border)] hover:border-[var(--text-primary)] group cursor-pointer duration"
    >
      <div
        class="flex items-center sm:justify-between justify-center gap-8 py-8 relative"
      >
        <div class="sm:flex flex-1 items-center gap-8 hidden">
          <h1 class="count-title xl:text-6xl lg:text-5xl md:text-4xl text-3xl">
            ${count(i)}
          </h1>
          <h1 class="xl:text-6xl lg:text-5xl md:text-4xl text-3xl line-clamp-1">
            ${item.title}
          </h1>
        </div>

        <div class="flex gap-8 items-center">
          <div
            class="flex flex-col items-center justify-query gap-4 duration group-hover:opacity-100 2xl:opacity-0"
          >
            <div class="magnetic">
              <button class="button-outline p-0! size-[60px]! flex-center view-light-box-button" id=${i}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="size-7 rotate-90"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g id="style=linear"> <g id="zoom in"> <path id="vector" d="M17.2767 17.2769L21.2374 21.2375" stroke-width="1.5" stroke-linecap="round"></path> <circle id="vector_2" cx="11.0529" cy="11.0529" r="8.3029" stroke-width="1.5"></circle> <path id="vector_3" d="M11 8.22021L11 13.8771" stroke-width="1.5" stroke-linecap="round"></path> <path id="vector_4" d="M13.89 11L8.23314 11" stroke-width="1.5" stroke-linecap="round"></path> </g> </g> </g></svg>
              </button>
            </div>
            ${
              item.link
                ? `<div class="magnetic"><a href="${item.link}" target="_blank" class="group">
              <button class="button-primary p-0! size-[60px]! flex-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  class="stroke-[var(--text-primary-inverse)] size-7"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </g>
                </svg>
              </button>
            </a></div>`
                : ""
            }
          </div>

          <div class="relative project-card sm:w-72 w-54 aspect-[16/12] rad overflow-hidden view-light-box-trigger" id=${i}>
            <img
              src="${item.image}"
              alt="${item.title}"
              class="project-image object-cover scale-120 size-full"
              sizes="(max-width: 768px) 85vw, 50vw"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
    `
    )
    .join("")}
  </div>`;
};

const projectStackedCards = ({ sticky } = { sticky: false }) => {
  return `<div class="relative 2xl:px-32 space-y-16 sex">
    ${projects
      .map(
        (item, i) => `
      <div
      class="stacked-card view-light-box-trigger aspect-[16/10] z-30 overflow-hidden block group rad ${
        sticky ? "sticky top-16" : "relative"
      }"
      id=${i}
    >
      <img
        src="${item.image}"
        alt="${item.title}"
        sizes="(max-width: 768px) 100vw, 75vw"
        class="object-cover rad scale-115 project-image size-full"
        loading="lazy"
      />

      <div
        class="absolute left-0 bottom-0 size-full bg-gradient-to-b from-black/45 to-black/0 rad opacity-0 group-hover:opacity-100 duration"
      ></div>

      <div
        class="absolute left-8 top-0 w-[calc(100%-64px)] sm:flex hidden items-start justify-between gap-4 rad group-hover:translate-y-full -translate-y-full duration"
      >
        <div class="text-4xl flex gap-4">
          <h1 class="active text-white!">${count(i)}</h1>
          <h1 class="mix-blend-difference line-clamp-1 flex-1 text-white!">
            ${item.title}
          </h1>
        </div>
        <div class="flex flex-wrap gap-4 capitalize font-[var(--font-poppins)] text-sm text-primary">
          ${item.tags
            .slice(0, 3)
            .map(
              (tag) =>
                `<span class="rounded-full py-2 px-4 bg-white/15 text-white">${tag}</span>`
            )
            .join("")}

            ${
              item.tags.length - 3 > 0
                ? `<span class="rounded-full py-2 px-4 bg-white/15 text-white">+${
                    item.tags.length - 3
                  }</span>`
                : ""
            }
        </div>
      </div>
    </div>
      `
      )
      .join("")}
  </div>`;
};

export const renderProjects = (option) => {
  return option === "side-cards"
    ? projectSideCards()
    : option === "cards"
    ? projectCards()
    : option === "3-cards"
    ? projectCards({ threeCols: true })
    : option === "list"
    ? projectList()
    : option === "stacked-cards"
    ? projectStackedCards()
    : option === "stacked-sticky-cards"
    ? projectStackedCards({ sticky: true })
    : `<h1 class="text-red-500! text-6xl lowercase! text-center">variant doesn't exists, please check the spelling of variant</h1>`;
};
