import React, {useEffect, useState} from 'react';
import {
  Link as RouterLink,
} from 'react-router';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import CssBaseline from '@mui/material/CssBaseline';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import Slide from '@mui/material/Slide';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { IconButton, Link, Stack, Tooltip, useColorScheme } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

import {PAGES} from "./constants";

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window?: () => Window;
  children?: React.ReactElement<unknown>;
}


const NavBar = (props: Props) => {
  const [currTheme, setCurrTheme] = useState<'light' | 'dark'>('dark');
  const {mode, setMode} = useColorScheme();

  useEffect(() => {
    if (mode && mode !== currTheme) {
      setMode(currTheme)
    }
  }, [mode, currTheme, setMode])

  const HideOnScroll = (props: Props) => {
    const { children, window } = props;
    // Note that you normally won't need to set the window ref as useScrollTrigger
    // will default to window.
    // This is only being set here because the demo is in an iframe.
    const trigger = useScrollTrigger({
      target: window ? window() : undefined,
    });

    return (
      <Slide appear={false} direction="down" in={!trigger}>
        {children ?? <div />}
      </Slide>
    );
  }


  const handleLinkedInClick = () => {
    window.open('https://www.linkedin.com/in/john-soter-jws13/', '_blank');
  }

  const handleGitHubClick = () => {
    window.open('https://github.com/johnsoter13', '_blank');
  }

  return (
    <>
      <CssBaseline />
      <HideOnScroll {...props}>
        <AppBar>
          <Toolbar>
            <Stack direction="row" sx={{width: '100%', justifyContent: 'flex-end'}}>
              <Stack direction="row" alignItems="center" justifyContent="flex-start" flexGrow={1} gap={2}>
                {PAGES.map(({text, path}) => (
                  <Link key={text} component={RouterLink} to={path} sx={{color: 'text.primary', marginRight: '1rem', cursor: 'pointer'}}>{text}</Link>
                ))}
              </Stack>
              <Stack direction="row" sx={{justifyContent: 'flex-end', marginRight: '1rem'}}>
                <Tooltip title="LinkedIn">
                  <IconButton onClick={handleLinkedInClick} aria-label='link to Linkedin'>
                    <LinkedInIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="GitHub">
                  <IconButton onClick={handleGitHubClick} aria-label='link to GitHub'>
                    <GitHubIcon />
                  </IconButton>
                </Tooltip>
                </Stack>
                <Stack direction="row" sx={{justifyContent: 'flex-end'}}>
                <Tooltip title={currTheme === 'dark' ? "Switch to Light Theme" : "Switch to Dark Theme"}>
                <IconButton 
                  onClick={() => setCurrTheme(currTheme === 'dark' ? 'light' : 'dark')} aria-label='toggle theme'
                >
                  {currTheme === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
                </Tooltip>
              </Stack>
            </Stack>
          </Toolbar>
        </AppBar>
      </HideOnScroll>
      <Toolbar />
    </>
  );
}

export default NavBar;
