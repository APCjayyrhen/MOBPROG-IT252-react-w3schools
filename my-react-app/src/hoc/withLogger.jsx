import React, { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  return (props) => {
    useEffect(() => {
      console.log(`Viewed section: ${componentName}`);
    }, []);

    return <WrappedComponent {...props} />;
  };
};

export default withLogger;
