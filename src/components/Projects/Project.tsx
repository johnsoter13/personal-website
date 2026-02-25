import { Button, Card, CardActionArea, CardActions, CardContent, CardMedia, Typography } from "@mui/material";
import React, { useCallback } from "react";


const Project = ({ title, description, githubLink, image }: { title: string, description: string, githubLink: string, image: string }) => {
  const handleGithubClick = useCallback(() => {
    window.open(githubLink, '_blank');
  }, [githubLink]);

  return (
    <Card>
      <CardActionArea onClick={handleGithubClick}>
      <CardMedia
        sx={{ height: 140 }}
        image={image}
        title={title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {description}
        </Typography>
      </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default React.memo(Project);