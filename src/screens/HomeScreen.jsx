import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import heroImage from '../assets/CONCEIT.jpg';


const colors = {
  khakiBackground: '#f5f5dc', // A light, classic khaki/cream (Background)
  darkAccent: '#4e3f30',      // Dark Brown (Replaced Olive Drab for accents/headings)
  lightText: '#444444',       // Dark grey for better readability (Body text) 
  cardBackground: '#f0f0e0'   // Slightly darker cream for card background
};

function HomeScreen() {
  
  const accentColor = { color: colors.darkAccent };
  
  const logoHeaderStyle = {
    fontFamily: 'Impact, Haettenschweiler, Arial Narrow Bold, sans-serif',
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: '5px',
    ...accentColor 
  };
  
  // Global style for body text and overall font family
  const bodyTextStyle = { 
    fontFamily: 'Quicksand, sans-serif', 
    fontWeight: 'bold',                  
    color: colors.lightText 
  };
  
  // Style for the footer background
  const footerStyle = {
    backgroundColor: colors.darkAccent,
    color: colors.khakiBackground,
    padding: '20px 0',
    marginTop: '40px',
    textAlign: 'center'
  };

  // Style for the social links
  const socialLinkStyle = {
    color: colors.khakiBackground,
    textDecoration: 'none',
    margin: '0 10px',
    fontWeight: 'bold'
  };
  
  return (
  
    <Container 
      fluid // Outer container keeps the background edge-to-edge
      style={{ 
        backgroundColor: colors.khakiBackground, 
        ...bodyTextStyle 
      }}
    >
      
      {/* 🎯 THE NEW FIX: Replacing the inner Container with a Div and adding padding (px-5) */}
      <div className="py-5 px-5"> 
        
        {/* About Section - Single Column, full width */}
        <section className="mb-5">
          <h1 className="mb-4" style={logoHeaderStyle}>
            About CONCEIT: Quiet Confidence. Intentional Design.
          </h1>
          
          {/* Content Stacked Vertically - Single Column */}
          <img 
            src={heroImage} 
            alt="CONCEIT Brand Hero Shot"
            className="img-fluid rounded shadow-lg mb-4" 
            style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', border: `3px solid ${colors.darkAccent}` }}
          />
          
          <p className="lead mb-3">
            CONCEIT is a Filipino streetwear brand founded in 2020 that redefines the meaning of self-worth. We transform the word 'conceit' from a negative connotation into a powerful statement of unapologetic self-love and inner confidence. Based at the Bridgetowne Blvd, Bridgetowne Destination Estate, corner C-5, Quezon City, Metro Manila, we create intentional apparel for expressing yourself, not impressing others.
          </p>
          <p>
            In a world chasing loud trends, CONCEIT carves its niche with a minimalist, high-quality, and emotional aesthetic. Our mission is to empower you to feel good in your own clothes, focusing on quality materials and timeless designs that speak volumes in their subtlety. Our pieces are chapters in a story, crafted to be durable and reflective of your personal style journey.
          </p>
        </section>

        {/* What We Do Section */}
        <section className="mb-5">
          <h2 className="mb-4" style={accentColor}>What We Do: Intentional Apparel</h2>
          <p className="mb-3">
            We specialize in high-quality, minimalist streetwear essentials. Our design philosophy centers on coherence and narrative, ensuring every item contributes to the brand's quiet intensity.
          </p>
          <p className="mb-3">
            Our core offerings include: Minimalist Essentials (Shirts, Polos, Tank Tops), Quality Outerwear (Cardigans and Jackets), Timeless Bottoms (Trousers and Shorts), and Accessories (Intentional Headwear).
          </p>
          <p>
            Physical Location: Our Concept Shop is located at Spatio, Opus Mall, and our main office is in Bridgetowne, Quezon City.
          </p>
        </section>

        {/* Philosophy Section (Mission Re-titled) */}
        <section className="mb-5">
          <h2 className="mb-4" style={accentColor}>Our Philosophy: Dress for Self-Worth</h2>
          <Card style={{ backgroundColor: colors.cardBackground, borderColor: colors.darkAccent }}>
            <Card.Body>
              <p className="mb-0">
                To be the premier Filipino streetwear brand known for its commitment to unapologetic self-worth. We use minimalist design and high-quality construction to create clothing that allows individuals to express their inner confidence authentically, moving beyond the need for external validation.
              </p>
            </Card.Body>
          </Card>
        </section>

        {/* Team Section */}
        <section className="mb-5">
          <h2 className="mb-4" style={accentColor}>The Team Behind CONCEIT</h2>
          <p>
            CONCEIT was founded on a shared vision of self-love and meticulous design. The brand's direction is led by its dedicated co-founders:
          </p>
          <Row>
            <Col md={6} className="mb-3">
              <Card className="h-100 shadow-sm" style={{ backgroundColor: colors.cardBackground, border: 'none' }}>
                <Card.Body>
                  <h5 style={accentColor}>Sam Jacinto - CEO & Founder</h5>
                  {/* Text inside cards inherits Quicksand bold from the Container */}
                  <p>The visionary driving the brand's creative direction, mood boarding, and philosophical narrative. Sam ensures every collection remains true to the CONCEIT ethos.</p> 
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 shadow-sm" style={{ backgroundColor: colors.cardBackground, border: 'none' }}>
                <Card.Body>
                  <h5 style={accentColor}>Kim Mark Dacallos - Co-Founder</h5>
                  <p>Instrumental in the launch, growth, and daily operations, Kim focuses on business development and ensuring a smooth, quality experience for the CONCEIT community.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>

        {/* Why Choose CONCEIT Section */}
        <section className="mb-5">
          <h2 className="mb-4" style={accentColor}>Why Choose CONCEIT?</h2>
          <Row>
            <Col md={6} className="mb-3">
              <Card className="h-100 shadow-sm" style={{ backgroundColor: colors.cardBackground, border: 'none' }}>
                <Card.Body>
                  <h5 style={accentColor}>✓ Unapologetic Self-Love</h5>
                  <p>Our clothes are designed to celebrate your own value, not to impress others.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 shadow-sm" style={{ backgroundColor: colors.cardBackground, border: 'none' }}>
                <Card.Body>
                  <h5 style={accentColor}>✓ Minimalist, Emotional Aesthetic</h5>
                  <p>We stand out by being quiet—focused on subtle details and timeless silhouettes.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 shadow-sm" style={{ backgroundColor: colors.cardBackground, border: 'none' }}>
                <Card.Body>
                  <h5 style={accentColor}>✓ High-Quality, Intentional Pieces</h5>
                  <p>Each piece is a chapter, carefully selected for its role in the larger CONCEIT story.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="h-100 shadow-sm" style={{ backgroundColor: colors.cardBackground, border: 'none' }}>
                <Card.Body>
                  <h5 style={accentColor}>✓ Community Loyalty</h5>
                  <p>Built on trust and durable quality that our long-time customers rely on.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>
      </div> {/* End of full-width div */}
      
      {/* FOOTER SECTION - Using the original centered Container for the footer text */}
      <footer style={footerStyle}>
        <Container>
          <Row>
            <Col>
              <h5 className="mb-3">Connect with CONCEIT</h5>
              
              {/* Social Links */}
              <a 
                href="https://www.facebook.com/conceitco" 
                target="_blank" 
                rel="noopener noreferrer"
                style={socialLinkStyle}
              >
                Facebook
              </a>
              
              <a 
                href="https://www.instagram.com/conceitofficial" 
                target="_blank" 
                rel="noopener noreferrer"
                style={socialLinkStyle}
              >
                Instagram
              </a>
              
              <p className="mt-3 mb-0" style={{ fontSize: '0.9em' }}>
                &copy; {new Date().getFullYear()} CONCEIT. All Rights Reserved.
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </Container>
  )
}

export default HomeScreen;
