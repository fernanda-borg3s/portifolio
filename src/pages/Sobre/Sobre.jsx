import Container from "react-bootstrap/esm/Container";
import Row from 'react-bootstrap/Row';
import GridLayout from "../../components/GridLayout/GridLayout";
import Col from 'react-bootstrap/Col';
import Perfil from '../../assets/img/Profile.png';
import './Sobre.css'
import Footer from "../../components/Footer/Footer";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

function Sobre(){
    const { t } = useLanguage();

    const education = t('about.education');
    const certificates = t('about.certificates');
    const competencies = t('about.competencies');
    const experiences = t('about.experiences');

    return(
        <>
         <Container className="container-sobre">
            <Row className="mt-5 ajuste-grid">
                <Col className="col-6 ">
                    <GridLayout >
                        <div className='row p-2 d-flex flex-colum'>
                        <h1>{t('about.aboutMe')}</h1>
                        <p style={{ textAlign: 'justify', paddingRight: "10px" }}>
                            {t('about.biography')}
                        </p>
                        </div>
                    </GridLayout>
                </Col>
                <Col className="profile d-flex align-items-center justify-content-center ms-3">
                   <img src={Perfil} alt="" />
                </Col>
                <Col>
                    <GridLayout  >
                    <div className='row d-flex flex-colum'>
                        <h1>{t('about.educationTitle')}</h1>
                        {education.map((item, index) => (
                            <div key={index} className="pt-2 pb-2 mt-2 mb-4">
                                <p className="fw-bold mb-0 fs-5">
                                    <i className="bi bi-mortarboard-fill"> </i>
                                    {item.title}
                                </p>
                                <p className="mb-0">{item.institution}</p>
                                <p className="fw-light">{item.period}</p>
                            </div>
                        ))}
                    </div>
                    </GridLayout>
                </Col>
            </Row>
            <Row className="mt-4">
                <Col>
                    <GridLayout   >
                        <div className='row p-2 d-flex flex-colum'>
                        <div className="" style={{fontSize:'17px'}}>
                        <h1>{t('about.certificatesTitle')}</h1>
                            <ul>
                                {certificates.map((certificate, index) => (
                                    <li key={index}>{certificate}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="mt-5" style={{fontSize:'17px'}}>
                            <h1>{t('about.competenciesTitle')}</h1>
                            <ul>
                                {competencies.map((competency, index) => (
                                    <li key={index}>{competency}</li>
                                ))}
                            </ul>
                        </div>
                        </div>
                    </GridLayout>
                </Col>
                <Col className="col-8 ">
                    <GridLayout >
                        <div className='row p-2 d-flex flex-colum'>
                            <h1>{t('about.experienceTitle')}</h1>
                            {experiences.map((experience, index) => (
                                <div key={index} className="pt-2 pb-2">
                                    <p className="fw-light mb-0" style={{fontSize:"13px"}}>{experience.period}</p>
                                    <p className="fw-bold mb-0 fs-5">{experience.role}</p>
                                    <p className="mb-1">{experience.place}</p>
                                    <ul className="fw-light">
                                        {experience.details.map((detail, detailIndex) => (
                                            <li key={detailIndex}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </GridLayout>
                </Col>
            </Row>
            <Footer/>
        </Container>
        </>
    )
}

export default Sobre;
