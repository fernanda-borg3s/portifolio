import { useState } from 'react';
import Container from "react-bootstrap/esm/Container";
import Row from 'react-bootstrap/Row';
import GridLayout from "../../components/GridLayout/GridLayout";
import Col from 'react-bootstrap/Col';
import Button from "../../components/Button/Button.jsx";
import Ancora from "../../components/Button/Ancora.jsx";
import Footer from "../../components/Footer/Footer";
import Particle from "../../components/Particles/Particles";
import Modals from '../../components/Modals/Modals';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import ImgProjetos from '../../assets/img/Pages.png'
import ImgAvatar from '../../assets/img/Avatar.png'
import './Home.css'


function Home(){
    const { t } = useLanguage();
    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);
    return(
        <>
        <Container>
            <Row className="mt-5">
                <Col className="col-6">
                    <GridLayout >
                        <div className='row w-100 d-flex flex-colum'>
                            <h1 className=''>{t('home.greeting')}</h1>
                            <div className=''>
                                <p >{t('home.intro')}</p>
                                <div className=''>
                                <a className="btn-contato" href="/FernandaBorgesCurriculo.pdf" download="Curriculo-FernandaBorges.pdf" type="application/pdf" style={{width: '150px'}}>{t('home.downloadResume')}</a>
                                </div>                               
                            </div>                         
                        </div>
                       
                    </GridLayout>
                </Col>
                <Col>
                    <GridLayout mostrarImg='block-img' >
                         <div className='row mb-2 d-flex justify-content-end'>
                         <img src={ImgProjetos} style={{width:'150px'}}/>
                        </div>
                        <div className='row w-100'>
                        <h1 className='mt-2'>{t('home.myProjects')}</h1>
                        <div className='texto-grid d-flex justify-content-between align-items-center'>
                            <p >{t('home.explore')}</p>
                            <div className=''>
                            <Ancora size='arrow-right' onLink='/projetos'>
                            <i className="bi bi-chevron-right"></i>
                            </Ancora>
                            </div>          
                        </div>                        
                    </div>
                        
                    </GridLayout>
                </Col>
                <Col>
                    <GridLayout  mostrarImg='block-img' >
                         <div className='row' >
                         <img src={ImgAvatar} style={{width:'130px'}} />
                        </div>
                        <div className='row w-100 '>
                        <h1 className='mt-2'>{t('home.about')}</h1>
                        <div className='texto-grid d-flex justify-content-between align-items-center'>
                            <p >{t('home.explore')}</p>
                            <div className=''>
                            <Ancora size='arrow-right' onLink='/sobre'>
                            <i className="bi bi-chevron-right"></i>
                            </Ancora>
                            </div>          
                        </div>                        
                    </div>
                         
                    </GridLayout>
                </Col>
            </Row>
            <Row className="mt-4 row-2-home">
                <Col> 
                    <GridLayout>
                        <div className='row w-100 d-flex flex-colum '>
                            <h1 className=''>{t('home.talkToMe')}</h1>
                            <div className=''>
                                <p >{t('home.contactPitch')}</p>
                                <div className=''>
                                <Button size='btn-contato' onClick={handleShow}>{t('home.contact')}</Button>
                                </div>                               
                            </div>                         
                        </div>
                        
                    </GridLayout>
                    
                </Col>
                <Col className="col-particula">
                    
                        <Particle ></Particle>
                  
                </Col>
                <Col className="col-6">
                    <GridLayout >
                          <div className='row w-100 '>
                            <h1 className=''>{t('home.skills')}</h1>
                            <div className='texto-grid d-flex'>
                            
                                <div className='div-inside-skills'>
                                <p className="p-2 fs-5">{t('home.skillsList')}</p>
                                </div>                               
                            </div>                         
                        </div>
                       
                    </GridLayout>
                </Col>
            </Row>
         
            <Footer/>
            <Modals show={show} handleClose={() => setShow(false)}/>
        </Container>
      

        </>
    )
}

export default Home;