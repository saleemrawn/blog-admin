import { Outlet } from "react-router";
import { Nav, Footer } from "./components";
import { Box, Container, Grid } from "@radix-ui/themes";
import { Toaster } from "react-hot-toast";
import { Sidebar } from "./components";

function App() {
  return (
    <>
      <Box height={"100vh"} pt={"4"}>
        <Grid
          columns={"1fr"}
          rows={"1fr auto"}
          areas={`"content" "footer"`}
          height={"100%"}
          width={"auto"}
        >
          <Box gridArea={"content"}>
            <Grid columns={"auto 1fr"} rows={"1fr"} areas={`"sidebar body"`}>
              <Box gridArea={"sidebar"}>
                <Sidebar />
              </Box>

              <Box gridArea={"body"}>
                <Toaster toastOptions={{ duration: 2000 }} />
                <main>
                  <Outlet />
                </main>
              </Box>
            </Grid>
          </Box>

          <Box gridArea={"footer"}>
            <Footer />
          </Box>
        </Grid>
      </Box>
    </>
  );
}

export default App;
