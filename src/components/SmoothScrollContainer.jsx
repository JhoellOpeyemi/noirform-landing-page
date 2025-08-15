// library/hook import
import { ReactLenis } from "lenis/react";
import PropTypes from "prop-types";

const SmoothScrollContainer = ({ children }) => {
  return (
    <ReactLenis root options={{ lerp: 0.05 }}>
      {children}
    </ReactLenis>
  );
};

SmoothScrollContainer.propTypes = {
  children: PropTypes.element,
};

export default SmoothScrollContainer;
