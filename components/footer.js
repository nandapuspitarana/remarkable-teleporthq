import React from 'react'

import PropTypes from 'prop-types'

import Branding from './branding'

const Footer = (props) => {
  return (
    <>
      <footer className="footer-footer">
        <div className="footer-information">
          <div className="footer-content">
            <div className="footer-header">
              <Branding></Branding>
              <p className="footer-text">{props.text2}</p>
            </div>
            <div className="footer-contact-list">
              <div className="footer-contact">
                <img
                  alt={props.imageAlt}
                  src={props.imageSrc}
                  className="footer-image"
                />
                <span className="footer-text01">{props.text11}</span>
              </div>
              <div className="footer-contact1">
                <img
                  alt={props.imageAlt1}
                  src={props.imageSrc1}
                  className="footer-image1"
                />
                <span className="footer-text02">{props.text22}</span>
              </div>
            </div>
          </div>
          <span className="footer-copyright">{props.copyright}</span>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <span className="link">{props.text}</span>
            <span className="link">{props.text1}</span>
            <span className="link">{props.text21}</span>
            <span className="link">{props.text3}</span>
            <span className="link">{props.text4}</span>
            <span className="link">{props.text5}</span>
          </div>
          <div className="footer-column1">
            <span className="link">{props.text6}</span>
            <span className="link">{props.text7}</span>
            <span className="link">{props.text8}</span>
            <span className="link">{props.text9}</span>
          </div>
        </div>
      </footer>
      <style jsx>
        {`
          .footer-footer {
            width: 100%;
            display: flex;
            position: relative;
            max-width: var(--dl-size-size-maxwidth);
            align-items: flex-start;
            padding-left: var(--dl-space-space-oneandhalfunits);
            margin-bottom: var(--dl-space-space-fourunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: row;
            justify-content: space-between;
          }
          .footer-information {
            gap: var(--dl-space-space-fiveunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .footer-content {
            gap: var(--dl-space-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .footer-header {
            gap: var(--dl-space-space-twounits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .footer-text {
            color: rgb(18, 40, 33);
            width: 100%;
            font-size: 18px;
            max-width: 600px;
            font-family: Lato;
            line-height: 27px;
          }
          .footer-contact-list {
            gap: var(--dl-space-space-oneandhalfunits);
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .footer-contact {
            gap: 11px;
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: center;
          }
          .footer-image {
            width: 24px;
            height: 18px;
            object-fit: cover;
          }
          .footer-text01 {
            color: rgb(18, 40, 33);
            width: 100%;
            font-size: 18px;
            font-family: Lato;
            line-height: 18px;
          }
          .footer-contact1 {
            gap: 11px;
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: center;
          }
          .footer-image1 {
            width: 18px;
            height: 24px;
            object-fit: cover;
            margin-left: 3px;
            margin-right: 3px;
          }
          .footer-text02 {
            color: rgb(18, 40, 33);
            width: 100%;
            font-size: 18px;
            font-family: Lato;
            line-height: 18px;
          }
          .footer-copyright {
            color: rgb(18, 40, 33);
            width: 100%;
            font-size: 14px;
            font-family: Lato;
            line-height: 21px;
          }
          .footer-links {
            gap: 110px;
            display: flex;
            align-items: flex-start;
            padding-right: 135px;
            flex-direction: row;
          }
          .footer-column {
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .footer-column1 {
            width: 100%;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          @media (max-width: 991px) {
            .footer-footer {
              gap: var(--dl-space-space-threeunits);
              align-items: flex-start;
              padding-left: var(--dl-space-space-oneandhalfunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
              flex-direction: column;
              justify-content: flex-start;
            }
            .footer-content {
              gap: var(--dl-space-space-oneandhalfunits);
            }
            .footer-header {
              gap: var(--dl-space-space-unit);
            }
            .footer-copyright {
              display: none;
            }
            .footer-links {
              gap: var(--dl-space-space-threeunits);
              padding-right: 0px;
              flex-direction: column;
            }
          }
        `}
      </style>
    </>
  )
}

Footer.defaultProps = {
  text5: 'Contact',
  text9: 'Facebook',
  text1: 'Training\n',
  copyright: '©2022 Product Calgary. All Rights Reserved.',
  imageAlt: 'image',
  text: 'About',
  text2:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliquat enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
  imageSrc: '/group%201639.svg',
  text3: 'Membership',
  text11: 'office@remarkable.template',
  text8: 'Twitter',
  text4: 'Blog',
  text6: 'Linkedin',
  text21: 'Events',
  text22: '+0 222.345.987',
  imageAlt1: 'image',
  imageSrc1: '/group%201640.svg',
  text7: 'Instagram',
}

Footer.propTypes = {
  text5: PropTypes.string,
  text9: PropTypes.string,
  text1: PropTypes.string,
  copyright: PropTypes.string,
  imageAlt: PropTypes.string,
  text: PropTypes.string,
  text2: PropTypes.string,
  imageSrc: PropTypes.string,
  text3: PropTypes.string,
  text11: PropTypes.string,
  text8: PropTypes.string,
  text4: PropTypes.string,
  text6: PropTypes.string,
  text21: PropTypes.string,
  text22: PropTypes.string,
  imageAlt1: PropTypes.string,
  imageSrc1: PropTypes.string,
  text7: PropTypes.string,
}

export default Footer
