import React, { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: 'Asia Pacific College • Magallanes, Makati City',
      section: 'IT252'
    };
  }

  render() {
    return (
      <div className="apc-banner" title="Official Student Status">
        Micael • BSIT ({this.state.section}) • {this.state.campus}
      </div>
    );
  }
}

export default LegacyBadge;
