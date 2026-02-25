import { Box, Typography } from "@mui/material";

import {PROJECTS} from "./constants";
import Project from "./Project";

const Projects = () => {
  return (
    <>
      <Typography component="h2" variant="h3" sx={{margin: "1rem 0"}}>Projects</Typography>
      <Box component="div" className="projects__container">
        {PROJECTS.map(({name, description, githubLink, image}) => (
          <Project key={name} title={name} description={description} githubLink={githubLink} image={image} />
        ))}
      </Box>
    </>
  )
};

export default Projects;
