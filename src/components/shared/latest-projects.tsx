import { LoadingImage } from "@/components/shared/loading-image"
import { publishedProjects } from "@/config/projects"
import { HomeProjectCard } from "@/components/shared/home-project-card"

import { ProjectsLoadMore } from "@/components/shared/projects-load-more"

export function LatestProjects({
  headingLevel = "h3",
  loadMore = false,
}: {
  headingLevel?: "h2" | "h3"
  loadMore?: boolean
}) {
  const cards = publishedProjects.map((project) => (
    <HomeProjectCard
      key={project.id}
      id={`project-${project.id}`}
      href={project.href}
      title={project.title}
      description={project.description}
      badges={project.badges}
      releaseYear={project.releaseYear}
      headingLevel={headingLevel}
      cover={
        <LoadingImage
          src={project.cover.src}
          alt={project.cover.alt}
          quality={100}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1399px) 50vw, 656px"
          className="object-cover"
        />
      }
    />
  ))

  return loadMore ? (
    <ProjectsLoadMore cards={cards} />
  ) : (
    <div className="grid gap-6 md:grid-cols-2">{cards}</div>
  )
}
