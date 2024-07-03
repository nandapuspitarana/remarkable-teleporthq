import React from 'react'

import PropTypes from 'prop-types'

const Card = (props) => {
  return (
    <>
      <div className="card-card card">
        <div className="card-header">
          <img alt="image" src={props.icon} className="card-icon" />
          <h3 className="card-heading">{props.title}</h3>
        </div>
      </div>
      <style jsx>
        {`
          .card-card {
            position: relative;
            align-items: center;
            padding-top: var(--dl-space-space-oneandhalfunits);
            border-color: var(--dl-color-gray-black);
            border-width: 1px;
            border-radius: var(--dl-radius-radius-radius8);
            padding-bottom: var(--dl-space-space-oneandhalfunits);
            justify-content: center;
          }
          .card-header {
            gap: var(--dl-space-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .card-icon {
            height: 50px;
            object-fit: cover;
          }
          .card-heading {
            color: rgb(18, 40, 33);
            font-size: 24px;
            max-width: 600px;
            font-style: normal;
            text-align: center;
            font-weight: 500;
          }
        `}
      </style>
    </>
  )
}

Card.defaultProps = {
  icon: '/group%201643.svg',
  title: 'Web Development',
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
}

Card.propTypes = {
  icon: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
}

export default Card
