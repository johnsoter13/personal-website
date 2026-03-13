import { Box } from "@mui/material";

const Page = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box component="main">
      {children}
    </Box>
  )
}

export default Page;