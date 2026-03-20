'use client';

import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useMenuContext } from '../../../context/menu';
import useCursorStyle from '../../../hooks/useCursorStyle';
import useMediaQuery from '../../../hooks/useMediaQuery';
import useStyledTheme from '../../../hooks/useStyledTheme';
import AnimateOnScreen from '../../AnimateOnScreen';
import Arrow from '../../Icons/Arrow';
import projects from '../../../utils/constants/projects';
import {
  ContentSection,
  ProjectAnchor,
  ProjectInfo,
  ProjectTitle,
  VideoPreview,
  MenuContainer,
  MenuButton,
} from './styles';

const transition = {
  duration: 0.45,
  ease: [0.4, 0, 0.2, 1],
};

const ProjectItem = ({ project }) => {
  const controlsInfo = useAnimation();
  const controlsArrow = useAnimation();
  const {
    addCursorBorder,
    removeCursorBorder,
    setCursorLabel,
    resetCursorLabel,
  } = useCursorStyle();
  const isTabletView = useMediaQuery(
    ({ breakpoints }) => `(max-width:${breakpoints.sizes.tablet}px)`,
  );

  const handleAnchorHoverStart = React.useCallback(() => {
    addCursorBorder();
    setCursorLabel('VIEW');
    controlsInfo.start({ opacity: 1 });
    controlsArrow.start({ x: 0 });
  }, [addCursorBorder, setCursorLabel, controlsInfo, controlsArrow]);

  const handleAnchorHoverEnd = React.useCallback(() => {
    removeCursorBorder();
    resetCursorLabel();
    controlsInfo.start({ opacity: 0 });
    controlsArrow.start({ x: isTabletView ? -25.19 : -33 });
  }, [removeCursorBorder, resetCursorLabel, controlsInfo, controlsArrow, isTabletView]);

  React.useEffect(() => {
    controlsArrow.start({ x: isTabletView ? -25.19 : -33 });
  }, [controlsArrow, isTabletView]);

  return (
    <AnimateOnScreen>
      <motion.div>
        <ProjectAnchor
          href={`/projects/${project.id}`}
          onHoverStart={handleAnchorHoverStart}
          onHoverEnd={handleAnchorHoverEnd}
        >
          <ProjectInfo>
            <h3>Featured Project</h3>
            <motion.div
              initial={{ opacity: 0 }}
              animate={controlsInfo}
              transition={transition}
              className="project-info"
            >
              <h4>{project.category}</h4>
              <h4>{project.year}</h4>
            </motion.div>
            <ProjectTitle>
              {project.title.split(' ').map((word, i) => (
                <React.Fragment key={i}>
                  {word} <br />
                </React.Fragment>
              ))}
              <span className="arrow">
                <Arrow animate={controlsArrow} transition={transition} />
              </span>
            </ProjectTitle>
          </ProjectInfo>
          <VideoPreview>
            <video loop autoPlay muted src={project.video} />
          </VideoPreview>
        </ProjectAnchor>
      </motion.div>
    </AnimateOnScreen>
  );
};

const FeaturedProject = () => {
  const theme = useStyledTheme();
  const [{ isMenuOpen }] = useMenuContext();
  const {
    addCursorColor,
    resetCursorColor,
    addCursorBorder,
    removeCursorBorder,
  } = useCursorStyle();

  const handleMouseEnter = React.useCallback(() => {
    addCursorBorder();
    addCursorColor(theme.text);
  }, [addCursorColor, addCursorBorder, theme.text]);

  const handleMouseLeave = React.useCallback(async () => {
    if (isMenuOpen) return;

    removeCursorBorder();
    resetCursorColor();
  }, [removeCursorBorder, resetCursorColor, isMenuOpen]);

  return (
    <ContentSection>
      {projects.map((project) => (
        <ProjectItem key={project.id} project={project} />
      ))}
      <AnimateOnScreen>
        <MenuContainer>
          <MenuButton
            sticky={false}
            title="All Projects"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </MenuContainer>
      </AnimateOnScreen>
    </ContentSection>
  );
};

export default FeaturedProject;
