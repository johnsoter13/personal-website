import { Box } from "@mui/material";

const Container = ({ children }: { children: React.ReactNode,  }) => {
  return <Box className="container" component="div" sx={{ backgroundColor: "background.paper"}}>{children}</Box>;
};

export default Container;