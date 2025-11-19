import React, { useState } from 'react';
import { Layout, Row, Col, Divider, Typography, Space, Button, Input, Badge, message, Card } from 'antd';
import {
  FacebookFilled,
  TwitterCircleFilled,
  InstagramFilled,
  YoutubeFilled,
  PinterestFilled,
  HeartFilled,
  PhoneFilled,
  MailFilled,
  EnvironmentFilled,
  GiftFilled,
  CrownFilled,
  SafetyCertificateFilled,
  TruckFilled,
  CreditCardFilled,
  ArrowRightOutlined,
  ShoppingFilled,
  StarFilled,
  TrophyFilled,
  GlobalOutlined,
  CustomerServiceFilled
} from '@ant-design/icons';

const { Footer } = Layout;
const { Title, Text, Link } = Typography;

const EcommerceFooter = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (email) {
      message.success('Thank you for subscribing!');
      setEmail('');
    } else {
      message.warning('Please enter your email address');
    }
  };

  return (
    <Footer style={{
      background: 'linear-gradient(135deg, #ff1493 0%, #dc143c 50%)',
      color: 'white',
      padding: '0',
      marginTop: '80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 80%, rgba(255, 20, 147, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(220, 20, 60, 0.3) 0%, transparent 50%)',
        zIndex: 1
      }}></div>

      {/* Top Features Section */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Row 
          gutter={[16, 16]} 
          style={{ 
            background: 'rgba(255, 255, 255, 0.15)',
            padding: '40px 20px',
            backdropFilter: 'blur(15px)',
            borderBottom: '2px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          {[
            { icon: <TruckFilled />, title: 'Free Shipping', desc: 'On orders over $50' },
            { icon: <CreditCardFilled />, title: 'Secure Payment', desc: '100% Secure & Safe' },
            { icon: <GiftFilled />, title: 'Special Gifts', desc: 'Surprise your loved ones' },
            { icon: <CrownFilled />, title: 'Premium Quality', desc: 'Fresh & Beautiful' },
            { icon: <TrophyFilled />, title: 'Award Winning', desc: 'Best Florist 2024' },
            { icon: <CustomerServiceFilled />, title: '24/7 Support', desc: 'Always here for you' }
          ].map((feature, index) => (
            <Col xs={24} sm={12} md={8} lg={4} key={index}>
              <Card
                bordered={false}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '15px',
                  textAlign: 'center',
                  height: '100%',
                  transition: 'all 0.3s ease'
                }}
                bodyStyle={{ padding: '20px 10px' }}
                hoverable
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <div style={{ fontSize: '32px', color: '#fff000', marginBottom: '10px' }}>
                  {feature.icon}
                </div>
                <Text strong style={{ color: 'white', fontSize: '14px', display: 'block', marginBottom: '5px' }}>
                  {feature.title}
                </Text>
                <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '12px' }}>
                  {feature.desc}
                </Text>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Main Footer Content */}
      <div style={{ padding: '60px 20px', position: 'relative', zIndex: 2 }}>
        <Row gutter={[40, 40]} justify="center">
          {/* Brand Section */}
          <Col xs={24} lg={6}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Title level={2} style={{ color: 'white', margin: 0, fontSize: '28px' }}>
                  <ShoppingFilled style={{ color: '#fff000', marginRight: '10px' }} />
                  Sohkin Flowers
                </Title>
                <Text style={{ 
                  color: 'rgba(255, 255, 255, 0.9)', 
                  lineHeight: '1.6',
                  fontSize: '15px',
                  display: 'block',
                  marginTop: '10px'
                }}>
                  Bringing beauty and fragrance to your special moments with premium quality flowers and gifts for every occasion.
                </Text>
              </div>
              
              <Space size="middle">
                {[
                  { icon: <FacebookFilled />, color: '#1877f2' },
                  { icon: <InstagramFilled />, color: '#e4405f' },
                  { icon: <TwitterCircleFilled />, color: '#1da1f2' },
                  { icon: <PinterestFilled />, color: '#bd081c' },
                  { icon: <YoutubeFilled />, color: '#ff0000' }
                ].map((social, index) => (
                  <Button
                    key={index}
                    type="text"
                    icon={social.icon}
                    style={{
                      color: 'white',
                      fontSize: '22px',
                      background: social.color,
                      width: '45px',
                      height: '45px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                ))}
              </Space>

             
            </Space>
          </Col>

          {/* Quick Links */}
          <Col xs={12} sm={8} md={6} lg={4}>
            <Title level={4} style={{ color: 'white', marginBottom: '25px', fontSize: '18px' }}>
              Quick Links
            </Title>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {['Home', 'Shop All', 'About Us', 'Contact', 'Blog', 'FAQs', 'Track Order', 'Store Locator'].map((item) => (
                <Link 
                  key={item}
                  href="#" 
                  style={{ 
                    color: 'rgba(255, 255, 255, 0.9)',
                    display: 'block',
                    padding: '6px 0',
                    transition: 'all 0.3s ease',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#fff000';
                    e.target.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  {item}
                </Link>
              ))}
            </Space>
          </Col>

          {/* Categories */}
          <Col xs={12} sm={8} md={6} lg={4}>
            <Title level={4} style={{ color: 'white', marginBottom: '25px', fontSize: '18px' }}>
              Categories
            </Title>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {[
                'Roses Collection', 'Lilies', 'Tulips', 'Orchids', 
                'Seasonal Flowers', 'Birthday Special', 'Anniversary', 
                'Wedding Collection', 'Sympathy', 'Congratulations'
              ].map((item) => (
                <Link 
                  key={item}
                  href="#" 
                  style={{ 
                    color: 'rgba(255, 255, 255, 0.9)',
                    display: 'block',
                    padding: '6px 0',
                    transition: 'all 0.3s ease',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#fff000';
                    e.target.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  {item}
                </Link>
              ))}
            </Space>
          </Col>

          {/* Contact & Newsletter */}
          <Col xs={24} md={12} lg={8}>
            <Card
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '20px',
                backdropFilter: 'blur(10px)'
              }}
              bodyStyle={{ padding: '30px' }}
            >
              <Title level={3} style={{ color: 'white', marginBottom: '20px', textAlign: 'center' }}>
                🌸 Stay Blooming! 🌸
              </Title>
              
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <Text style={{ color: 'rgba(255, 255, 255, 0.9)', textAlign: 'center', display: 'block' }}>
                  Subscribe to get exclusive offers, flower care tips, and early access to new collections!
                </Text>
                
                <Space.Compact style={{ width: '100%' }}>
                  <Input 
                    placeholder="Your email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.15)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      color: 'white',
                      borderRight: 'none',
                      height: '50px',
                      borderRadius: '25px 0 0 25px'
                    }}
                    onPressEnter={handleSubscribe}
                  />
                  <Button 
                    type="primary" 
                    icon={<ArrowRightOutlined />}
                    onClick={handleSubscribe}
                    style={{ 
                      background: '#fff000',
                      borderColor: '#fff000',
                      color: '#dc143c',
                      height: '50px',
                      borderRadius: '0 25px 25px 0',
                      fontWeight: 'bold'
                    }}
                  >
                    Subscribe
                  </Button>
                </Space.Compact>

                <Space direction="vertical" size="middle" style={{ width: '100%', marginTop: '20px' }}>
                  {[
                    { icon: <PhoneFilled style={{ color: '#fff000' }} />, text: '+1 (555) 123-4567' },
                    { icon: <MailFilled style={{ color: '#fff000' }} />, text: 'hello@sohkinflowers.com' },
                    { icon: <EnvironmentFilled style={{ color: '#fff000' }} />, text: '123 Flower St, Garden City' }
                  ].map((contact, index) => (
                    <Space key={index} style={{ width: '100%' }}>
                      {contact.icon}
                      <Text style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{contact.text}</Text>
                    </Space>
                  ))}
                </Space>
              </Space>
            </Card>
          </Col>
        </Row>

        <Divider style={{ borderColor: 'rgba(255, 255, 255, 0.3)', margin: '50px 0 30px' }} />

        {/* Bottom Footer */}
        <Row justify="space-between" align="middle" gutter={[20, 10]}>
          <Col xs={24} md={12}>
            <Space size="middle" wrap>
              <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '15px' }}>
                © {new Date().getFullYear()} Sohkin Flowers. Made with{' '}
                <HeartFilled style={{ color: '#fff000' }} /> by Techmintlab
              </Text>
              <Badge   style={{ background: '#fff000', color: '#dc143c' }}>
                <Text style={{ color: 'rgba(255, 255, 255, 0.9)' }}>Premium Florist</Text>
              </Badge>
            </Space>
          </Col>
          <Col xs={24} md={12}>
            <Row justify={{ md: "end" }} gutter={[16, 8]} wrap>
              {['Privacy Policy', 'Terms of Service', 'Shipping Policy', 'Refund Policy', 'Cookie Policy'].map((item) => (
                <Col key={item}>
                  <Link href="#" style={{ 
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '13px',
                    transition: 'color 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.color = '#fff000'}
                  onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
                  >
                    {item}
                  </Link>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </div>

      {/* Trust Badges */}
      <div style={{ 
        background: 'rgba(0, 0, 0, 0.25)', 
        padding: '25px 20px',
        borderTop: '2px solid rgba(255, 255, 255, 0.2)',
        position: 'relative',
        zIndex: 2
      }}>
        <Row justify="center" gutter={[20, 10]} align="middle">
          {[
            { icon: <SafetyCertificateFilled />, text: 'SSL Encrypted'  },
            { text: '100% Safe Checkout' },
            { text: 'Guaranteed Fresh' },
            { text: 'Quality Assured' },
            { text: 'Fast Delivery' }
          ].map((item, index) => (
            <React.Fragment key={index}>
              <Col>
                <Space size="small">
                  {item.icon && <span style={{ color: '#fff000', fontSize: '18px' }}>{item.icon}</span>}
                  {item.badge && (
                    <Badge.Ribbon text={item.badge} color="#fff000" style={{ color: '#dc143c', fontWeight: 'bold' }}>
                      <Text strong style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{item.text}</Text>
                    </Badge.Ribbon>
                  )}
                  {!item.badge && (
                    <Text strong style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px' }}>
                      {item.text}
                    </Text>
                  )}
                </Space>
              </Col>
              {index < 4 && (
                <Col>
                  <Text style={{ color: 'rgba(255, 255, 255, 0.5)' }}>•</Text>
                </Col>
              )}
            </React.Fragment>
          ))}
        </Row>
      </div>

      {/* Floating Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        fontSize: '60px',
        color: 'rgba(255, 255, 255, 0.1)',
        zIndex: 1
      }}>
        ❀
      </div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '5%',
        fontSize: '40px',
        color: 'rgba(255, 255, 255, 0.1)',
        zIndex: 1
      }}>
        🌹
      </div>
    </Footer>
  );
};

export default EcommerceFooter;