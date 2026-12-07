import React, { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  return (props) => {
    useEffect(() => {
      console.log(`[Portfolio Analytics] Viewed section: ${props.number}. ${props.title || componentName}`);
    }, [props.number, props.title]);

    return <WrappedComponent {...props} />;
  };
};

export default withLogger;
