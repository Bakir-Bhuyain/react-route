import React, { use } from 'react';

const InfoShow = ({ infoPromise }) => {
      const info = use(infoPromise);
      return (
            <div>
                  <h3>the info</h3>
                  <h3> {info.name}</h3>
            </div>
      );
};

export default InfoShow;