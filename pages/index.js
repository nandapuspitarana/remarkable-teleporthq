import React from 'react'
import Head from 'next/head'

import Card from '../components/card'
import Footer from '../components/footer'

const Home = (props) => {
  return (
    <>
      <div className="home-container">
        <Head>
          <title>Remarkable template</title>
          <meta property="og:title" content="Remarkable template" />
        </Head>
        <div className="home-navbar">
          <header data-thq="thq-navbar" className="home-navbar-interactive">
            <div className="home-branding">
              <span className="home-text">Pengaruh</span>
              <svg viewBox="0 0 1024 1024" className="home-icon">
                <path d="M128 128h768v768h-768z"></path>
              </svg>
              <span className="home-text01">Growth Hack Engineer</span>
            </div>
            <div
              data-thq="thq-navbar-nav"
              data-role="Nav"
              className="home-desktop-menu"
            >
              <nav className="home-links">
                <button className="home-button button">
                  <span>Layanan</span>
                </button>
                <button className="home-button01 button">
                  <span>Inside</span>
                </button>
                <button className="home-button02 button">Hubungi kami</button>
              </nav>
            </div>
            <div data-thq="thq-burger-menu" className="home-burger-menu">
              <img
                alt="image"
                src="/group%202084%5B1%5D.svg"
                className="home-hamburger"
              />
            </div>
            <div data-thq="thq-mobile-menu" className="home-mobile-menu">
              <div className="home-top">
                <div className="home-branding1">
                  <span className="home-text04">Remarkable</span>
                  <svg viewBox="0 0 1024 1024" className="home-icon02">
                    <path d="M128 128h768v768h-768z"></path>
                  </svg>
                  <span className="home-text05">Remarkable</span>
                </div>
                <div data-thq="thq-close-menu" className="home-menu-close">
                  <svg viewBox="0 0 1024 1024" className="home-icon04">
                    <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                  </svg>
                </div>
              </div>
              <nav className="home-links1">
                <button className="home-button03 button">
                  <span>Our offers</span>
                </button>
                <button className="home-button04 button">
                  <span>Get a fast quote</span>
                </button>
                <button className="home-button05 button">Menu</button>
              </nav>
              <div className="home-social-bar">
                <svg
                  viewBox="0 0 950.8571428571428 1024"
                  className="home-icon06"
                >
                  <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                </svg>
                <svg
                  viewBox="0 0 877.7142857142857 1024"
                  className="home-icon08"
                >
                  <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 181.143-3.429 70.286-19.429 132.571-70.857 184s-113.714 67.429-184 70.857c-60.571 3.429-120.571 2.857-181.143 2.857s-120.571 0.571-181.143-2.857c-70.286-3.429-132.571-19.429-184-70.857s-67.429-113.714-70.857-184c-3.429-60.571-2.857-120.571-2.857-181.143s-0.571-120.571 2.857-181.143c3.429-70.286 19.429-132.571 70.857-184s113.714-67.429 184-70.857c60.571-3.429 120.571-2.857 181.143-2.857s120.571-0.571 181.143 2.857c70.286 3.429 132.571 19.429 184 70.857s67.429 113.714 70.857 184c3.429 60.571 2.857 120.571 2.857 181.143z"></path>
                </svg>
                <svg
                  viewBox="0 0 602.2582857142856 1024"
                  className="home-icon10"
                >
                  <path d="M548 6.857v150.857h-89.714c-70.286 0-83.429 33.714-83.429 82.286v108h167.429l-22.286 169.143h-145.143v433.714h-174.857v-433.714h-145.714v-169.143h145.714v-124.571c0-144.571 88.571-223.429 217.714-223.429 61.714 0 114.857 4.571 130.286 6.857z"></path>
                </svg>
                <svg
                  viewBox="0 0 877.7142857142857 1024"
                  className="home-icon12"
                >
                  <path d="M585.143 857.143c-5.714-33.143-27.429-147.429-80-284.571-0.571 0-1.714 0.571-2.286 0.571 0 0-222.286 77.714-294.286 234.286-3.429-2.857-8.571-6.286-8.571-6.286 65.143 53.143 148 85.714 238.857 85.714 52 0 101.143-10.857 146.286-29.714zM479.429 510.286c-9.143-21.143-19.429-42.286-30.286-63.429-193.143 57.714-378.286 53.143-384.571 53.143-0.571 4-0.571 8-0.571 12 0 96 36.571 184 96 250.286v0c102.286-182.286 304.571-247.429 304.571-247.429 5.143-1.714 10.286-2.857 14.857-4.571zM418.286 389.143c-65.143-115.429-134.286-209.143-139.429-216-104.571 49.143-182.286 145.714-206.857 261.714 9.714 0 166.286 1.714 346.286-45.714zM809.143 571.429c-8-2.286-112.571-35.429-233.714-16.571 49.143 135.429 69.143 245.714 73.143 268 84-56.571 143.429-146.857 160.571-251.429zM349.143 148c-0.571 0-0.571 0-1.143 0.571 0 0 0.571-0.571 1.143-0.571zM686.286 230.857c-65.714-58.286-152.571-93.714-247.429-93.714-30.286 0-60 4-88.571 10.857 5.714 7.429 76.571 100.571 140.571 218.286 141.143-52.571 194.286-133.714 195.429-135.429zM813.714 508c-1.143-88.571-32.571-170.286-85.143-234.286-1.143 1.143-61.143 88-209.143 148.571 8.571 17.714 17.143 36 25.143 54.286 2.857 6.286 5.143 13.143 8 19.429 129.143-16.571 256.571 11.429 261.143 12zM877.714 512c0 242.286-196.571 438.857-438.857 438.857s-438.857-196.571-438.857-438.857 196.571-438.857 438.857-438.857 438.857 196.571 438.857 438.857z"></path>
                </svg>
                <svg viewBox="0 0 1024 1024" className="home-icon14">
                  <path d="M1013.8 307.2c0 0-10-70.6-40.8-101.6-39-40.8-82.6-41-102.6-43.4-143.2-10.4-358.2-10.4-358.2-10.4h-0.4c0 0-215 0-358.2 10.4-20 2.4-63.6 2.6-102.6 43.4-30.8 31-40.6 101.6-40.6 101.6s-10.2 82.8-10.2 165.8v77.6c0 82.8 10.2 165.8 10.2 165.8s10 70.6 40.6 101.6c39 40.8 90.2 39.4 113 43.8 82 7.8 348.2 10.2 348.2 10.2s215.2-0.4 358.4-10.6c20-2.4 63.6-2.6 102.6-43.4 30.8-31 40.8-101.6 40.8-101.6s10.2-82.8 10.2-165.8v-77.6c-0.2-82.8-10.4-165.8-10.4-165.8zM406.2 644.8v-287.8l276.6 144.4-276.6 143.4z"></path>
                </svg>
              </div>
            </div>
          </header>
        </div>
        <header className="home-hero">
          <div className="home-content">
            <h1 className="home-title">
              <span>
                Berikan
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <span className="home-text09">Pengaruh</span>
              <span> Besar Pada Bisnis Anda Dengan Sentuhan Teknologi</span>
            </h1>
            <span className="home-description">
              <span>
                Tim kami akan membantu menyediakan layanan digital untuk
                memudahkan pekerjaan, pengawasan, dan meningkatkan kelangsungan
                pertumbuhan bisnis.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <br></br>
            </span>
            <a href="#service" className="home-link button">
              Lihat Layanan
            </a>
            <img alt="image" src="/line-300w.png" className="home-image" />
          </div>
          <div className="home-image01">
            <img
              alt="image"
              src="https://images.unsplash.com/photo-1665686306574-1ace09918530?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDl8fGJ1c2luZXNzfGVufDB8fHx8MTY5MDU5NzIyMHww&amp;ixlib=rb-4.0.3&amp;w=1400"
              className="home-image02"
            />
            <img
              alt="image"
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDY1fHxidXNpbmVzc3xlbnwwfHx8fDE2OTA1OTcyOTF8MA&amp;ixlib=rb-4.0.3&amp;h=500"
              className="home-image03"
            />
          </div>
        </header>
        <section className="home-mission">
          <h2 className="home-text13">
            Maksimalkan ROI dalam pengembangan aplikasi perusahaan. Penetapan
            harga berdasarkan point pengembangan aplikasi
          </h2>
          <a href="#newsletter" className="home-link1 button">
            <span className="home-text14">Hubungi Kami</span>
          </a>
        </section>
        <section id="service" className="home-improve">
          <div className="home-heading">
            <h2 className="home-text15">Layanan Kami</h2>
            <p className="home-text16">
              Jasa layanan kami dihasilkan dari inovasi yang dikembangkan secara
              terus menerus berdasarkan kebutuhan pelanggan dalam setiap bisnis
              prosesnya.
            </p>
          </div>
          <div className="home-cards">
            <div className="home-row">
              <a href="#newsletter" className="home-link2">
                <Card
                  icon="/code.svg"
                  title="Web Development"
                  className="home-component"
                ></Card>
              </a>
              <a href="#newsletter" className="home-link3">
                <Card
                  icon="/android.svg"
                  title="App Development"
                  className="home-component1"
                ></Card>
              </a>
              <a href="#newsletter" className="home-link4">
                <Card
                  icon="/brand.svg"
                  title="Digital Branding"
                  className="home-component2"
                ></Card>
              </a>
              <a href="#newsletter" className="home-link5">
                <Card
                  icon="/bolt.svg"
                  title="Tools Growth Hacking"
                  className="home-component3"
                ></Card>
              </a>
            </div>
          </div>
        </section>
        <section className="home-partners">
          <div className="home-content1">
            <h2 className="home-text17">Project Kami</h2>
            <p className="home-text18">
              Dipercaya 10+ lebih perusahaan dari tahun 2018. Sudah memberikan
              konversi bisnis dengan digital.
            </p>
          </div>
          <div className="home-partners-desktop">
            <div className="home-column">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/meditech-200h.png"
                  className="home-image04 partner-image"
                />
              </div>
            </div>
            <div className="home-column01">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/permata%20residence%20bogor-200h.png"
                  className="home-image05 partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/biocalci-200h.png"
                  className="partner-image"
                />
              </div>
            </div>
            <div className="home-column02">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/hellomarketer-200h.png"
                  className="home-image07 partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/dusun%20bedugul-200h.png"
                  className="home-image08 partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/ssd-200h.png"
                  className="home-image09 partner-image"
                />
              </div>
            </div>
            <div className="home-column03">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/bintang%20pelajar-200h.jpeg"
                  className="home-image10 partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/berkah%20gemilang-200h.png"
                  className="home-image11 partner-image"
                />
              </div>
            </div>
          </div>
          <div className="home-partners-mobile">
            <div className="home-row1">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/group%202108.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/group%202111.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B5%5D.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B4%5D.svg"
                  className="partner-image"
                />
              </div>
            </div>
            <div className="home-column04">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B1%5D.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B3%5D.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B4%5D.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/group%202107.svg"
                  className="partner-image"
                />
              </div>
            </div>
            <div className="home-column05">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/group%202111.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/group%202108.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/group%202110.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B1%5D.svg"
                  className="partner-image"
                />
              </div>
            </div>
            <div className="home-column06">
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B2%5D.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B3%5D.svg"
                  className="partner-image"
                />
              </div>
              <div className="partner-container">
                <img
                  alt="image"
                  src="/vector%5B4%5D.svg"
                  className="partner-image"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="home-services">
          <div className="home-heading1">
            <h2 className="home-text19">Artikel</h2>
            <p className="home-text20">
              Berkembang bersama dengan selalu menambah ilmu
            </p>
          </div>
          <div className="home-sections">
            <div className="home-row2">
              <div className="home-section">
                <div className="home-header">
                  <h3 className="home-text21">Understand your customers</h3>
                  <div className="home-description1">
                    <p className="home-text22">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Excepteur sint occaecat cupidatat non proident,
                      sunt in culpa qui officia deserunt mollit anim id est
                      laborum.
                    </p>
                    <p className="home-text23">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </p>
                  </div>
                </div>
                <button className="button">
                  <span>
                    <span>Read more</span>
                    <br></br>
                  </span>
                </button>
              </div>
              <div className="home-section1">
                <div className="home-header1">
                  <h3 className="home-text27">Own your business</h3>
                  <div className="home-description2">
                    <p className="home-text28">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Excepteur sint occaecat cupidatat non proident,
                      sunt in culpa qui officia deserunt mollit anim id est
                      laborum.
                    </p>
                    <p className="home-text29">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </p>
                  </div>
                </div>
                <button className="button">
                  <span>
                    <span>Read more</span>
                    <br></br>
                  </span>
                </button>
              </div>
            </div>
            <div className="home-row3">
              <div className="home-section2">
                <div className="home-header2">
                  <h3 className="home-text33">How to build your team</h3>
                  <div className="home-description3">
                    <p className="home-text34">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Excepteur sint occaecat cupidatat non proident,
                      sunt in culpa qui officia deserunt mollit anim id est
                      laborum.
                    </p>
                    <p className="home-text35">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </p>
                  </div>
                </div>
                <button className="button">
                  <span>
                    <span>Read more</span>
                    <br></br>
                  </span>
                </button>
              </div>
              <div className="home-section3">
                <div className="home-header3">
                  <h3 className="home-text39">We can help your business</h3>
                  <div className="home-description4">
                    <p className="home-text40">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Excepteur sint occaecat cupidatat non proident,
                      sunt in culpa qui officia deserunt mollit anim id est
                      laborum.
                    </p>
                    <p className="home-text41">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </p>
                  </div>
                </div>
                <button className="button">
                  <span>
                    <span>Read more</span>
                    <br></br>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="home-banner">
          <div className="home-container1">
            <div className="home-header4">
              <h2 className="home-title1">
                Raih Banyak Keuntungan masuki dunia digital
              </h2>
              <p className="home-description5">
                Penting bagi para pemilik bisnis konvensional untuk mencari cara
                digitalisasi bisnis yang dijalankan.
              </p>
            </div>
            <a href="#newsletter" className="home-link6 button">
              <span>
                <span>Hubungi Kami</span>
                <br></br>
              </span>
            </a>
          </div>
        </section>
        <section className="home-mission1">
          <div className="home-content2">
            <h2 className="home-text48">
              Misi kami membantu pemilik bisnis dalam mengembangkan perusahaan
              masuk dunia digital
            </h2>
            <div className="home-description6">
              <p className="home-text49">
                Berdasarkan laporan We Are Social berjudul Digital 2021, jumlah
                pengguna internet di Indonesia hanya 72,7 juta orang pada 2015.
                Dalam waktu enam tahun, jumlah tersebut meroket hingga 178,68%
                menjadi 202,6 juta orang.
              </p>
              <p className="home-text50">
                Ini menandakan bahwa potensi dari usaha daring ini masih sangat
                besar, dilihat dari jumlah perkembangan-nya.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
        </section>
        <section className="home-galleries">
          <div className="home-gallery-desktop">
            <div className="home-column07">
              <img
                alt="image"
                src="https://images.unsplash.com/photo-1526657782461-9fe13402a841?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE0fHxsYXB0b3B8ZW58MHx8fHwxNjkxODg1MDk4fDA&amp;ixlib=rb-4.0.3&amp;w=1300"
                className="home-image27"
              />
            </div>
            <div className="home-column08">
              <div className="home-row4">
                <div className="home-yellow"></div>
                <img
                  alt="image"
                  src="https://images.unsplash.com/photo-1575024357670-2b5164f470c3?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE1fHxsYXB0b3B8ZW58MHx8fHwxNjkxODg1MDk4fDA&amp;ixlib=rb-4.0.3&amp;w=1300"
                  className="home-image28"
                />
              </div>
              <div className="home-row5">
                <img
                  alt="image"
                  src="/pexels-darina-belonogova-7964869%201-500w.png"
                  className="home-image29"
                />
                <img
                  alt="image"
                  src="/group%202106.svg"
                  className="home-image30"
                />
              </div>
            </div>
          </div>
          <div className="home-gallery-mobile">
            <div className="home-column09">
              <img
                alt="image"
                src="https://images.unsplash.com/photo-1575024357670-2b5164f470c3?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDE1fHxsYXB0b3B8ZW58MHx8fHwxNjkxODg1MDk4fDA&amp;ixlib=rb-4.0.3&amp;h=700"
                className="home-image31"
              />
              <img
                alt="image"
                src="/pexels-darina-belonogova-7964869%201-500w.png"
                className="home-image32"
              />
            </div>
            <div className="home-column10">
              <div className="home-yellow1"></div>
              <img
                alt="image"
                src="/pexels-darina-belonogova-8373875%203-400h.png"
                className="home-image33"
              />
              <div className="home-row6">
                <img
                  alt="image"
                  src="/group%202106.svg"
                  className="home-image34"
                />
              </div>
            </div>
          </div>
        </section>
        <section id="newsletter" className="home-newsletter">
          <div className="home-header5">
            <h2 className="home-text51">Serahkan pada ahlinya</h2>
            <p className="home-text52">
              Perusahaan adalah sebuah cerita. Jadikan ceritamu sebagai yang
              terbaik.
            </p>
          </div>
          <a href="https://tally.so/r/wblvd2" className="home-link6 button">
            <span>
              <span>Hubungi Kami</span>
              <br></br>
            </span>
          </a>
          <form
            action="https://formsubmit.co/nandarefansya@gmail.com"
            method="POST"
            enctype="application/x-www-form-urlencoded"
            className="home-form"
          ></form>
        </section>
        <Footer></Footer>
      </div>
      <style jsx>
        {`
          .home-container {
            width: 100%;
            display: flex;
            overflow: hidden;
            min-height: 100vh;
            align-items: center;
            flex-direction: column;
          }
          .home-navbar {
            width: 100%;
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .home-navbar-interactive {
            width: 100%;
            display: flex;
            position: relative;
            max-width: 1324px;
            align-items: center;
            padding-top: var(--dl-space-space-threeunits);
            padding-left: var(--dl-space-space-oneandhalfunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: row;
            padding-bottom: var(--dl-space-space-threeunits);
            justify-content: space-between;
          }
          .home-branding {
            gap: var(--dl-space-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: row;
            justify-content: center;
          }
          .home-text {
            color: rgb(18, 40, 33);
            font-size: 24px;
            line-height: 36px;
          }
          .home-icon {
            width: 7px;
            height: 7px;
          }
          .home-text01 {
            color: rgb(18, 40, 33);
          }
          .home-desktop-menu {
            display: flex;
          }
          .home-links {
            gap: var(--dl-space-space-threeunits);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: row;
            justify-content: center;
          }
          .home-button {
            color: rgb(18, 40, 33);
            font-size: 18px;
            font-family: Lato;
            line-height: 27px;
            padding-top: var(--dl-space-space-halfunit);
            padding-left: 0px;
            border-radius: 0px;
            padding-right: 0px;
            padding-bottom: var(--dl-space-space-halfunit);
            background-color: transparent;
          }
          .home-button01 {
            color: rgb(18, 40, 33);
            font-size: 18px;
            font-family: Lato;
            line-height: 27px;
            padding-top: var(--dl-space-space-halfunit);
            padding-left: 0px;
            border-radius: 0px;
            padding-right: 0px;
            padding-bottom: var(--dl-space-space-halfunit);
            background-color: transparent;
          }
          .home-button02 {
            color: rgb(18, 40, 33);
            font-size: 18px;
            font-family: Lato;
            line-height: 27px;
            border-color: rgba(18, 40, 33, 1);
            border-radius: 0px;
            background-color: transparent;
            border-left-width: 1px;
          }
          .home-burger-menu {
            display: none;
            align-items: center;
            flex-direction: row;
            justify-content: space-between;
          }
          .home-hamburger {
            width: 100px;
            object-fit: cover;
          }
          .home-mobile-menu {
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100vh;
            display: flex;
            z-index: 100;
            position: fixed;
            transform: translateX(100%);
            transition: 0.5s;
            padding-top: var(--dl-space-space-threeunits);
            padding-left: var(--dl-space-space-oneandhalfunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: column;
            padding-bottom: var(--dl-space-space-threeunits);
            justify-content: flex-start;
            background-color: #fff;
          }
          .home-top {
            width: 100%;
            display: flex;
            align-items: center;
            margin-bottom: var(--dl-space-space-threeunits);
            justify-content: space-between;
          }
          .home-branding1 {
            gap: var(--dl-space-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: row;
            justify-content: center;
          }
          .home-text04 {
            color: rgba(18, 40, 33, 1);
            font-size: 24px;
            line-height: 36px;
          }
          .home-icon02 {
            width: 7px;
            height: 7px;
          }
          .home-text05 {
            color: rgba(18, 40, 33, 1);
            font-size: 18px;
            font-family: Lato;
            line-height: 27px;
          }
          .home-menu-close {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .home-icon04 {
            width: 34px;
            height: 34px;
          }
          .home-links1 {
            gap: var(--dl-space-space-unit);
            display: flex;
            position: relative;
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
          }
          .home-button03 {
            color: var(--dl-color-gray-white);
            font-size: 18px;
            font-family: Lato;
            line-height: 27px;
            border-radius: 28px;
            background-color: rgb(18, 40, 33);
          }
          .home-button04 {
            color: var(--dl-color-gray-white);
            font-size: 18px;
            font-family: Lato;
            line-height: 27px;
            border-radius: 28px;
            background-color: rgb(18, 40, 33);
          }
          .home-button05 {
            color: var(--dl-color-gray-white);
            font-size: 18px;
            font-family: Lato;
            line-height: 27px;
            border-radius: 28px;
            background-color: rgb(18, 40, 33);
          }
          .home-social-bar {
            width: 100%;
            display: flex;
            padding: var(--dl-space-space-threeunits);
            margin-top: auto;
            justify-content: flex-start;
          }
          .home-icon06 {
            width: var(--dl-size-size-xsmall);
            height: var(--dl-size-size-xsmall);
            margin-right: var(--dl-space-space-twounits);
          }
          .home-icon08 {
            width: var(--dl-size-size-xsmall);
            height: var(--dl-size-size-xsmall);
            margin-right: var(--dl-space-space-twounits);
          }
          .home-icon10 {
            width: var(--dl-size-size-xsmall);
            height: var(--dl-size-size-xsmall);
            margin-right: var(--dl-space-space-twounits);
          }
          .home-icon12 {
            width: var(--dl-size-size-xsmall);
            height: var(--dl-size-size-xsmall);
            margin-right: var(--dl-space-space-twounits);
          }
          .home-icon14 {
            width: var(--dl-size-size-xsmall);
            height: var(--dl-size-size-xsmall);
          }
          .home-hero {
            gap: var(--dl-space-space-threeunits);
            width: 100%;
            height: 700px;
            display: flex;
            position: relative;
            max-width: var(--dl-size-size-maxwidth);
            align-items: center;
            padding-left: var(--dl-space-space-oneandhalfunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: row;
          }
          .home-content {
            gap: var(--dl-space-space-unit);
            width: auto;
            display: flex;
            position: relative;
            max-width: 1280px;
            align-items: flex-start;
            flex-direction: column;
            justify-content: flex-end;
          }
          .home-title {
            color: rgb(18, 40, 33);
            font-size: 42px;
            max-width: 600px;
            font-style: normal;
            font-weight: 500;
            line-height: 54px;
          }
          .home-text09 {
            font-weight: 900;
          }
          .home-description {
            color: rgb(18, 40, 33);
            font-size: 24px;
            max-width: 600px;
            font-family: Lato;
            line-height: 36px;
          }
          .home-link {
            margin-top: 10px;
            text-decoration: none;
          }
          .home-image {
            left: 0px;
            width: 240px;
            bottom: -410px;
            height: 330px;
            position: absolute;
            object-fit: cover;
          }
          .home-image01 {
            width: 720px;
            height: 700px;
            display: flex;
            overflow-x: hidden;
            align-items: flex-end;
            flex-direction: row;
            justify-content: space-between;
            background-color: rgba(250, 228, 142, 1);
          }
          .home-image02 {
            height: 100%;
            z-index: 100;
            object-fit: cover;
          }
          .home-image03 {
            right: 0px;
            width: 350px;
            bottom: 0px;
            height: 287px;
            z-index: 101;
            position: absolute;
            object-fit: cover;
          }
          .home-mission {
            gap: var(--dl-space-space-threeunits);
            width: 100%;
            display: flex;
            max-width: 1280px;
            align-items: flex-start;
            padding-top: 120px;
            padding-left: 290px;
            flex-direction: column;
            padding-bottom: 120px;
          }
          .home-text13 {
            color: rgb(18, 40, 33);
            font-size: 40px;
            max-width: 1000px;
            font-style: normal;
            font-weight: 500;
            line-height: 51px;
          }
          .home-link1 {
            text-decoration: none;
          }
          .home-text14 {
            line-height: 21px;
          }
          .home-improve {
            gap: var(--dl-space-space-fiveunits);
            width: 100%;
            display: flex;
            max-width: var(--dl-size-size-maxwidth);
            align-items: center;
            padding-left: var(--dl-space-space-oneandhalfunits);
            margin-bottom: 120px;
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: column;
          }
          .home-heading {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .home-text15 {
            color: rgb(18, 40, 33);
            font-size: 40px;
            max-width: 600px;
            font-style: normal;
            text-align: center;
            font-weight: 500;
            line-height: 51px;
          }
          .home-text16 {
            color: rgb(18, 40, 33);
            font-size: 20px;
            max-width: 600px;
            text-align: center;
            font-family: Lato;
            line-height: 30px;
          }
          .home-cards {
            gap: var(--dl-space-space-twounits);
            width: 100%;
            display: flex;
            align-self: center;
            align-items: stretch;
            flex-direction: row;
            justify-content: center;
          }
          .home-row {
            gap: var(--dl-space-space-twounits);
            display: flex;
            align-items: stretch;
          }
          .home-link2 {
            display: contents;
          }
          .home-component {
            text-decoration: none;
          }
          .home-link3 {
            display: contents;
          }
          .home-component1 {
            text-decoration: none;
          }
          .home-link4 {
            display: contents;
          }
          .home-component2 {
            text-decoration: none;
          }
          .home-link5 {
            display: contents;
          }
          .home-component3 {
            text-decoration: none;
          }
          .home-partners {
            gap: var(--dl-space-space-threeunits);
            width: 100%;
            display: flex;
            max-width: var(--dl-size-size-maxwidth);
            margin-top: 130px;
            align-items: center;
            border-color: var(--dl-color-gray-black);
            padding-left: var(--dl-space-space-oneandhalfunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: row;
            padding-bottom: 130px;
            border-bottom-width: 1px;
          }
          .home-content1 {
            gap: var(--dl-space-space-unit);
            width: 100%;
            display: flex;
            max-width: 400px;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text17 {
            color: rgb(18, 40, 33);
            font-size: 56px;
            font-style: normal;
            font-weight: 500;
          }
          .home-text18 {
            color: rgb(18, 40, 33);
            font-size: 20px;
            max-width: 300px;
            font-family: Lato;
            line-height: 30px;
          }
          .home-partners-desktop {
            gap: var(--dl-space-space-fourunits);
            flex: 1;
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .home-column {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-image04 {
            width: 120px;
            height: auto;
          }
          .home-column01 {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-image05 {
            width: 140px;
            height: auto;
          }
          .home-column02 {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-image07 {
            width: 100px;
            height: auto;
          }
          .home-image08 {
            width: 120px;
            height: auto;
          }
          .home-image09 {
            width: 140px;
            height: auto;
          }
          .home-column03 {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-image10 {
            width: 120px;
            height: auto;
          }
          .home-image11 {
            width: 140px;
            height: auto;
          }
          .home-partners-mobile {
            gap: var(--dl-space-space-fourunits);
            flex: 1;
            width: 100%;
            display: none;
            align-items: center;
            flex-direction: row;
          }
          .home-row1 {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-column04 {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-column05 {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-column06 {
            gap: var(--dl-space-space-fourunits);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-services {
            gap: var(--dl-space-space-fiveunits);
            width: 100%;
            display: flex;
            max-width: var(--dl-size-size-maxwidth);
            margin-top: 120px;
            align-items: flex-start;
            padding-left: var(--dl-space-space-oneandhalfunits);
            margin-bottom: 130px;
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: column;
          }
          .home-heading1 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text19 {
            color: rgb(18, 40, 33);
            font-size: 56px;
            max-width: 1000px;
            font-style: normal;
            font-weight: 500;
          }
          .home-text20 {
            color: rgb(18, 40, 33);
            font-size: 20px;
            max-width: 800px;
            font-family: Lato;
          }
          .home-sections {
            gap: var(--dl-space-space-fiveunits);
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: stretch;
            flex-direction: column;
            justify-content: flex-start;
          }
          .home-row2 {
            gap: 140px;
            display: flex;
            align-items: stretch;
            flex-direction: row;
            justify-content: flex-start;
          }
          .home-section {
            gap: var(--dl-space-space-threeunits);
            display: flex;
            max-width: 500px;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-header {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text21 {
            color: rgb(18, 40, 33);
            font-size: 36px;
            max-width: 1000px;
            font-style: normal;
            font-weight: 500;
          }
          .home-description1 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text22 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-text23 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-section1 {
            gap: var(--dl-space-space-threeunits);
            display: flex;
            max-width: 500px;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-header1 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text27 {
            color: rgb(18, 40, 33);
            font-size: 36px;
            max-width: 1000px;
            font-style: normal;
            font-weight: 500;
          }
          .home-description2 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text28 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-text29 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-row3 {
            gap: 140px;
            display: flex;
            align-items: stretch;
            flex-direction: row;
            justify-content: flex-start;
          }
          .home-section2 {
            gap: var(--dl-space-space-threeunits);
            display: flex;
            max-width: 500px;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-header2 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text33 {
            color: rgb(18, 40, 33);
            font-size: 36px;
            max-width: 1000px;
            font-style: normal;
            font-weight: 500;
          }
          .home-description3 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text34 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-text35 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-section3 {
            gap: var(--dl-space-space-threeunits);
            display: flex;
            max-width: 500px;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-header3 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text39 {
            color: rgb(18, 40, 33);
            font-size: 36px;
            max-width: 1000px;
            font-style: normal;
            font-weight: 500;
          }
          .home-description4 {
            gap: var(--dl-space-space-unit);
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text40 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-text41 {
            color: rgb(18, 40, 33);
            max-width: 1000px;
            font-family: Lato;
            line-height: 24px;
          }
          .home-banner {
            gap: var(--dl-space-space-threeunits);
            width: 100%;
            display: flex;
            max-width: var(--dl-size-size-maxwidth);
            align-items: center;
            padding-left: var(--dl-space-space-oneandhalfunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: column;
            justify-content: center;
          }
          .home-container1 {
            gap: var(--dl-space-space-threeunits);
            width: 100%;
            display: flex;
            align-items: center;
            padding-top: 110px;
            padding-left: var(--dl-space-space-fiveunits);
            padding-right: var(--dl-space-space-fiveunits);
            flex-direction: column;
            padding-bottom: var(--dl-space-space-fiveunits);
            background-color: #122821;
          }
          .home-header4 {
            gap: var(--dl-space-space-unit);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .home-title1 {
            color: rgb(230, 249, 224);
            width: 100%;
            font-size: 36px;
            max-width: 800px;
            font-style: normal;
            text-align: center;
            font-weight: 500;
            line-height: 46px;
          }
          .home-description5 {
            color: rgb(230, 249, 224);
            width: 100%;
            font-size: 20px;
            max-width: 550px;
            text-align: center;
            font-family: Lato;
            line-height: 30px;
          }
          .home-link6 {
            text-decoration: none;
          }
          .home-mission1 {
            width: 100%;
            display: flex;
            max-width: var(--dl-size-size-maxwidth);
            margin-top: 120px;
            align-items: flex-end;
            padding-left: var(--dl-space-space-oneandhalfunits);
            margin-bottom: var(--dl-space-space-fiveunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: column;
          }
          .home-content2 {
            gap: var(--dl-space-space-unit);
            width: 100%;
            display: flex;
            max-width: 1000px;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text48 {
            color: rgb(18, 40, 33);
            font-size: 40px;
            max-width: 1000px;
            font-style: normal;
            font-weight: 500;
          }
          .home-description6 {
            gap: 20px;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .home-text49 {
            color: rgb(18, 40, 33);
            font-size: 20px;
            max-width: 800px;
            font-family: Lato;
            line-height: 30px;
          }
          .home-text50 {
            color: rgb(18, 40, 33);
            font-size: 20px;
            max-width: 800px;
            font-family: Lato;
            line-height: 30px;
          }
          .home-galleries {
            width: 100%;
            display: flex;
            max-width: var(--dl-size-size-maxwidth);
            align-items: center;
            padding-left: var(--dl-space-space-oneandhalfunits);
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: column;
          }
          .home-gallery-desktop {
            gap: var(--dl-space-space-twounits);
            width: 100%;
            display: flex;
            max-width: 1280px;
            align-items: flex-start;
            flex-direction: row;
            justify-content: center;
          }
          .home-column07 {
            gap: var(--dl-space-space-twounits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .home-image27 {
            height: 700px;
            object-fit: cover;
          }
          .home-column08 {
            gap: var(--dl-space-space-twounits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .home-row4 {
            gap: var(--dl-space-space-twounits);
            width: 100%;
            display: flex;
            align-items: center;
            flex-direction: row;
          }
          .home-yellow {
            flex: 1;
            height: 330px;
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: center;
            background-color: #fae48e;
          }
          .home-image28 {
            height: 330px;
            object-fit: cover;
          }
          .home-row5 {
            gap: var(--dl-space-space-twounits);
            display: flex;
            align-items: flex-start;
            flex-direction: row;
          }
          .home-image29 {
            width: 435px;
            object-fit: cover;
          }
          .home-image30 {
            height: 400px;
            object-fit: cover;
          }
          .home-gallery-mobile {
            gap: var(--dl-space-space-twounits);
            width: 100%;
            display: none;
            max-width: 1280px;
            align-items: flex-start;
            flex-direction: row;
            justify-content: center;
          }
          .home-column09 {
            gap: var(--dl-space-space-twounits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .home-image31 {
            height: 700px;
            object-fit: cover;
          }
          .home-image32 {
            width: 435px;
            object-fit: cover;
          }
          .home-column10 {
            gap: var(--dl-space-space-twounits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .home-yellow1 {
            flex: 1;
            height: 330px;
            display: flex;
            align-items: center;
            flex-direction: row;
            justify-content: center;
            background-color: #fae48e;
          }
          .home-image33 {
            height: 330px;
            object-fit: cover;
          }
          .home-row6 {
            gap: var(--dl-space-space-twounits);
            display: flex;
            align-items: flex-start;
            flex-direction: row;
          }
          .home-image34 {
            height: 400px;
            object-fit: cover;
          }
          .home-newsletter {
            gap: var(--dl-space-space-threeunits);
            width: 100%;
            display: flex;
            max-width: var(--dl-size-size-maxwidth);
            align-self: center;
            align-items: center;
            padding-top: 140px;
            border-color: var(--dl-color-gray-black);
            padding-left: var(--dl-space-space-oneandhalfunits);
            margin-bottom: 120px;
            padding-right: var(--dl-space-space-oneandhalfunits);
            flex-direction: column;
            padding-bottom: 140px;
            justify-content: center;
            border-top-width: 0px;
            border-bottom-width: 1px;
          }
          .home-header5 {
            gap: var(--dl-space-space-unit);
            width: 100%;
            display: flex;
            position: relative;
            align-self: flex-start;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .home-text51 {
            color: rgb(18, 40, 33);
            width: auto;
            font-size: 56px;
            max-width: auto;
            align-self: center;
            font-style: normal;
            text-align: center;
            font-weight: 500;
          }
          .home-text52 {
            color: rgb(18, 40, 33);
            width: auto;
            font-size: 20px;
            align-self: center;
            text-align: center;
            line-height: 30px;
          }
          .home-form {
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-self: flex-start;
            flex-direction: column;
            justify-content: flex-start;
          }
          @media (max-width: 991px) {
            .home-navbar-interactive {
              padding-left: var(--dl-space-space-oneandhalfunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
            }
            .home-text {
              color: rgb(18, 40, 33);
              font-size: 24px;
              line-height: 36px;
            }
            .home-icon {
              display: none;
            }
            .home-text01 {
              display: none;
            }
            .home-icon02 {
              display: none;
            }
            .home-text05 {
              display: none;
            }
            .home-hero {
              gap: var(--dl-space-space-threeunits);
              height: auto;
              align-items: flex-start;
              padding-left: var(--dl-space-space-oneandhalfunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
              flex-direction: column;
            }
            .home-image {
              display: none;
            }
            .home-image01 {
              width: 100%;
              height: auto;
              position: static;
              align-items: flex-end;
              aspect-ratio: 1;
              justify-content: flex-start;
            }
            .home-image03 {
              right: 23px;
              bottom: 0px;
              height: 430px;
              position: absolute;
            }
            .home-mission {
              gap: var(--dl-space-space-unit);
              padding-top: var(--dl-space-space-threeunits);
              padding-left: var(--dl-space-space-oneandhalfunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
              padding-bottom: var(--dl-space-space-fourunits);
            }
            .home-text13 {
              font-size: 18px;
              text-align: center;
              line-height: 23px;
            }
            .home-link1 {
              width: var(--dl-size-size-xlarge);
              align-self: center;
              text-align: center;
            }
            .home-text14 {
              font-family: Lato;
            }
            .home-improve {
              gap: var(--dl-space-space-fiveunits);
              padding-left: var(--dl-space-space-oneandhalfunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
            }
            .home-cards {
              flex-direction: column;
            }
            .home-partners {
              padding-left: var(--dl-space-space-oneandhalfunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
              flex-direction: column;
              padding-bottom: 60px;
            }
            .home-content1 {
              align-items: center;
              justify-content: center;
            }
            .home-text17 {
              text-align: center;
            }
            .home-text18 {
              text-align: center;
            }
            .home-partners-desktop {
              display: none;
              flex-wrap: wrap;
              flex-direction: column;
            }
            .home-column {
              flex-direction: row;
            }
            .home-column01 {
              flex-direction: row;
            }
            .home-column02 {
              flex-direction: row;
            }
            .home-column03 {
              flex-direction: row;
            }
            .home-partners-mobile {
              gap: 10px;
              display: flex;
              flex-wrap: wrap;
              flex-direction: column;
            }
            .home-row1 {
              gap: 10px;
              flex-direction: row;
            }
            .home-column04 {
              gap: 10px;
              flex-direction: row;
            }
            .home-column05 {
              gap: 10px;
              flex-direction: row;
            }
            .home-column06 {
              gap: 10px;
              flex-direction: row;
            }
            .home-services {
              margin-top: var(--dl-space-space-fourunits);
              padding-left: 20px;
              margin-bottom: var(--dl-space-space-fourunits);
              padding-right: 20px;
            }
            .home-row2 {
              gap: var(--dl-space-space-fourunits);
            }
            .home-row3 {
              gap: var(--dl-space-space-fourunits);
            }
            .home-banner {
              padding-left: var(--dl-space-space-oneandhalfunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
            }
            .home-mission1 {
              margin-top: var(--dl-space-space-fourunits);
              padding-left: var(--dl-space-space-oneandhalfunits);
              margin-bottom: var(--dl-space-space-twounits);
              padding-right: var(--dl-space-space-oneandhalfunits);
            }
            .home-text48 {
              font-size: 30px;
            }
            .home-gallery-desktop {
              display: none;
            }
            .home-gallery-mobile {
              gap: var(--dl-space-space-halfunit);
              display: flex;
            }
            .home-column09 {
              gap: var(--dl-space-space-halfunit);
              align-items: flex-end;
            }
            .home-image31 {
              width: 280px;
              height: 400px;
            }
            .home-image32 {
              width: 240px;
            }
            .home-column10 {
              align-items: flex-start;
            }
            .home-yellow1 {
              flex: 0 0 auto;
              width: 220px;
              height: 300px;
            }
            .home-image33 {
              width: 260px;
              height: 170px;
            }
            .home-image34 {
              width: 220px;
              height: 290px;
            }
            .home-newsletter {
              gap: var(--dl-space-space-oneandhalfunits);
              padding-top: var(--dl-space-space-threeunits);
              padding-left: var(--dl-space-space-oneandhalfunits);
              margin-bottom: var(--dl-space-space-threeunits);
              padding-right: var(--dl-space-space-oneandhalfunits);
              padding-bottom: var(--dl-space-space-threeunits);
            }
            .home-text51 {
              font-size: 32px;
            }
            .home-text52 {
              font-size: 16px;
              line-height: 24px;
            }
          }
          @media (max-width: 767px) {
            .home-desktop-menu {
              display: none;
            }
            .home-burger-menu {
              width: 40px;
              height: 40px;
              display: flex;
              aspect-ratio: 1;
              border-radius: var(--dl-radius-radius-round);
              justify-content: center;
              background-color: #e6f9e0;
            }
            .home-hamburger {
              width: 16px;
              height: 8px;
            }
            .home-button03 {
              color: rgb(18, 40, 33);
              padding-left: 0px;
              background-color: transparent;
            }
            .home-button04 {
              color: rgb(18, 40, 33);
              padding-left: 0px;
              background-color: transparent;
            }
            .home-button05 {
              color: rgb(18, 40, 33);
              padding-left: 0px;
              background-color: transparent;
            }
            .home-social-bar {
              padding-left: var(--dl-space-space-twounits);
              padding-right: var(--dl-space-space-twounits);
            }
            .home-title {
              font-size: 36px;
              line-height: 46px;
            }
            .home-description {
              font-size: 16px;
              line-height: 24px;
            }
            .home-image03 {
              height: 300px;
            }
            .home-mission {
              align-items: center;
            }
            .home-link1 {
              width: var(--dl-size-size-xlarge);
            }
            .home-text15 {
              font-size: 32px;
              line-height: 41px;
            }
            .home-text16 {
              font-size: 16px;
              line-height: 24px;
            }
            .home-content1 {
              align-items: center;
            }
            .home-text18 {
              max-width: 100%;
              text-align: center;
            }
          }
          @media (max-width: 479px) {
            .home-social-bar {
              padding-top: var(--dl-space-space-twounits);
              padding-left: var(--dl-space-space-unit);
              padding-right: var(--dl-space-space-unit);
              padding-bottom: var(--dl-space-space-twounits);
            }
            .home-image03 {
              height: 170px;
            }
            .home-link1 {
              width: var(--dl-size-size-xlarge);
            }
            .home-row {
              flex-direction: column;
            }
            .home-partners {
              margin-top: var(--dl-space-space-fourunits);
            }
            .home-services {
              gap: var(--dl-space-space-oneandhalfunits);
            }
            .home-text19 {
              font-size: 32px;
            }
            .home-text20 {
              color: rgb(18, 40, 33);
              font-size: 16px;
              font-family: Lato;
              line-height: 24px;
            }
            .home-sections {
              gap: var(--dl-space-space-threeunits);
            }
            .home-row2 {
              gap: var(--dl-space-space-threeunits);
              flex-direction: column;
            }
            .home-section {
              gap: var(--dl-space-space-oneandhalfunits);
            }
            .home-text21 {
              font-size: 24px;
            }
            .home-section1 {
              gap: var(--dl-space-space-oneandhalfunits);
            }
            .home-text27 {
              font-size: 24px;
            }
            .home-row3 {
              gap: var(--dl-space-space-threeunits);
              flex-direction: column;
            }
            .home-section2 {
              gap: var(--dl-space-space-oneandhalfunits);
            }
            .home-text33 {
              font-size: 24px;
            }
            .home-section3 {
              gap: var(--dl-space-space-oneandhalfunits);
            }
            .home-text39 {
              font-size: 24px;
            }
            .home-container1 {
              gap: var(--dl-space-space-oneandhalfunits);
              padding-top: var(--dl-space-space-threeunits);
              padding-left: var(--dl-space-space-halfunit);
              padding-right: var(--dl-space-space-halfunit);
              padding-bottom: var(--dl-space-space-threeunits);
            }
            .home-title1 {
              font-size: 32px;
              line-height: 41px;
            }
            .home-description5 {
              font-size: 16px;
              line-height: 24px;
            }
            .home-text48 {
              font-size: 18px;
              line-height: 24px;
            }
            .home-text49 {
              font-size: 16px;
              line-height: 24px;
            }
            .home-text50 {
              font-size: 16px;
              line-height: 24px;
            }
            .home-image31 {
              width: 140px;
              height: 200px;
            }
            .home-image32 {
              width: 120px;
            }
            .home-yellow1 {
              width: 110px;
              height: 150px;
            }
            .home-image33 {
              width: 130px;
              height: 85px;
            }
            .home-image34 {
              width: 110px;
              height: 145px;
            }
          }
        `}
      </style>
    </>
  )
}

export default Home
