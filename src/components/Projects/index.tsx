import { Box } from "@mui/material";

import {PROJECTS} from "./constants";
import Project from "./Project";

const Projects = () => {
  return (
    <>
      <Box component="h2">Projects</Box>
      <Box component="div" className="projects__container">
        {PROJECTS.map(({name, description, githubLink, image}) => (
          <Project key={name} title={name} description={description} githubLink={githubLink} image={image} />
        ))}
      </Box>
    </>
  )
};

export default Projects;
