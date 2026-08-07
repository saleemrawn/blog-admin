import { Outlet } from "react-router";
import { Footer } from "./components";
import { Box, Container, Grid } from "@radix-ui/themes";
import { Toaster } from "react-hot-toast";
import { Sidebar } from "./components";

function App() {
  const appName = "The Blog Admin";

  return (
    <>
      <Box height={"100%"} pt={"4"}>
        <Grid
          columns={"1fr"}
          rows={"1fr auto"}
          areas={`"content" "footer"`}
          height={"100%"}
          width={"auto"}
        >
          <Box gridArea={"content"}>
            <Grid columns={"auto 1fr"} rows={"1fr"} areas={`"sidebar body"`}>
              <Box gridArea={"sidebar"} minWidth={"17.5rem"}>
                <Sidebar appName={appName} />
              </Box>

              <Box gridArea={"body"}>
                <Toaster toastOptions={{ duration: 2000 }} />
                <main>
                  <Outlet context={appName} />
                </main>
              </Box>
            </Grid>
          </Box>

          <Box gridArea={"footer"}>
            <Footer appName={appName} />
          </Box>
        </Grid>
      </Box>
    </>
  );
}

export default App;
