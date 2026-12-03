import React, { Component } from 'react';
import withLogger from '../hoc/withLogger';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { campus: 'Magallanes, Makati City' };
  }

  render() {
    return (
      <div className="apc-banner" title="Official Student Status">
        <p>2nd Year IT Student • Asia Pacific College ({this.state.campus})</p>
      </div>
    );
  }
}

export default withLogger(LegacyBadge, 'LegacyBadge');
