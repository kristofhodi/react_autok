import { useEffect, useState } from "react";
import type { Car } from "../types/Car";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { toast } from "react-toastify";
import {
  Button,
  Card,
  Carousel,
  Col,
  Container,
  Image,
  Row,
} from "react-bootstrap";

const HomePage = () => {
  const [autok, setAutok] = useState<Array<Car>>([]);
  const [kosar, setKosar] = useState<Array<Number>>(
    JSON.parse(localStorage.getItem("kosar") ?? "[]")
  );

  useEffect(() => {
    apiClient
      .get("/autok")
      .then((res) => setAutok(res.data))
      .catch(() => toast.error("Valami kaka"));
  }, []);

  useEffect(() => {
    localStorage.setItem("kosar", JSON.stringify(kosar));
  }, [kosar]);

  const generateCard = (c: Car) => {
    return (
      <Col>
        <Card style={{ width: "18rem" }}>
          <Carousel>
            {c.images.map((url) => (
              <Carousel.Item>
                <Image
                  src={`${BACKEND_URL}/kepek/${url}`}
                  width={350}
                  height={200}
                />
              </Carousel.Item>
            ))}
          </Carousel>
          <Card.Body>
            <Card.Title>{c.marka}</Card.Title>
            <Card.Text>{c.modell}</Card.Text>
            <Card.Text>{c.evjarat}</Card.Text>
            <Card.Text>{c.szin}</Card.Text>
            <Card.Text>{c.leiras}</Card.Text>

            <Button
              onClick={() => {
                setKosar([...kosar, Number(c.id)]);
                toast.success("Sikeresen a kosárba tetted a terméket!");
              }}
              variant="success"
            >
              Kosárba
            </Button>
          </Card.Body>
        </Card>
      </Col>
    );
  };
  return (
    <>
      <Container>
        <Row xs={"auto"} md={"auto"} className="g-4">
          {autok.map((c) => generateCard(c))}
        </Row>
      </Container>
    </>
  );
};

export default HomePage;
