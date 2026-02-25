import { Box } from "@mui/material";

const Container = ({ children }: { children: React.ReactNode,  }) => {
  return <Box className="container" component="div">{children}</Box>;
};

export default Container;