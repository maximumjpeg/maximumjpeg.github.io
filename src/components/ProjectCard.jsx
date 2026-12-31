function ProjectCard({ project }) {
  return (
    <li key={project.name} >{project.name}</li>
  )
}

export default ProjectCard;