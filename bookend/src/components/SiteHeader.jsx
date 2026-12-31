import { useContext } from "react";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

const Header = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();
  
	function MouseOver(event) {
        event.target.style.background = '#314EA3';
    }
	function MouseOut(event) {
        event.target.style.background = '#1a3173';
    }

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: "#1a3173", mb: '1em'}}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{ color: "inherit", textDecoration: "none", fontWeight: "bold" }}
          >
            BookEnd
          </Typography>

          <Box component="nav" sx={{ display: "flex", gap: 3 }}>
            {context.isAuthenticated ? (
              <>
                <Button color="inherit"onMouseEnter={MouseOver} onMouseOut={MouseOut} component={Link} to="/books">
                  Books
                </Button>
				<Button color="inherit"onMouseEnter={MouseOver} onMouseOut={MouseOut} component={Link} to="/favourites">
                  Favourites
                </Button>
                <Button color="inherit"onMouseEnter={MouseOver} onMouseOut={MouseOut} component={Link} to="/profile">
                  Profile
                </Button>
				
              </>
            ) : (
              <>
                <Button color="inherit" onMouseEnter={MouseOver} onMouseOut={MouseOut}component={Link} to="/login">
                  Login
                </Button>
                <Button color="inherit"onMouseEnter={MouseOver} onMouseOut={MouseOut} component={Link} to="/signup">
                  Signup
                </Button>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {context.isAuthenticated ? (
            <>
              <Typography>Welcome {context.userName}!</Typography>
              <Button
                color="inherit"
                variant="outlined"
                onClick={() => context.signout()}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Typography>You are not logged in</Typography>
              <Button
                color="inherit"
                variant="outlined"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
