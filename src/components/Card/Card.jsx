import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useEffect, useState } from 'react';
import './Card.css'
import Projetos from '../../../data.js'
import Ancora from '../Button/Ancora.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

function CardLayout(){
    const { language, t } = useLanguage();
    const [projetos, setprojetos] = useState([]);

    useEffect(() => {
      setprojetos(Projetos);
    }, []);

    const [expandedIndex, setExpandedIndex] = useState(-1);
    const toggleContent = (index) => {
        setExpandedIndex(expandedIndex === index ? -1 : index);
    };

    return(
        <>
            <Row lg={2} md={2} sm={1} className="g-4 mt-4">
            {[...projetos].sort((a, b) => b.id - a.id).map((project, index) => {
                const conteudo = project[language];

                return (
                <Col key={project.id}>
                    <Card className='card-coluna'>
                        <Card.Img variant="top" className='img-card' src={project.img}/>
                        <Card.Body>
                            <Card.Title className='d-flex align-items-center justify-content-between'>
                                <div>
                                    <h1>{conteudo.titulo}</h1>
                                    <h2>{conteudo.tecnologias}</h2>
                                </div>
                                <button className="btn-projeto" onClick={() => toggleContent(index)}>
                                    {expandedIndex === index ? t('projects.viewLess') : t('projects.viewMore')}
                                </button>
                            </Card.Title>
                            {expandedIndex === index && (
                                <div>
                                    <Card.Text>{conteudo.descricao}</Card.Text>
                                    <div className='d-flex align-items-center justify-content-around'>
                                    {conteudo.botoes.map((botao, buttonIndex) => (
                                        <Ancora key={buttonIndex} size='btn-projeto' onLink={botao.link}>
                                            {botao.label}
                                        </Ancora>
                                    ))}
                                    </div>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
                );
            })}
            </Row>
        </>
    )
}

export default CardLayout;
