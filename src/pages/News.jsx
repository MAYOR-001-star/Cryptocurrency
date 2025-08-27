import React, { useState } from "react";
import { Typography, Select, Row, Col, Avatar, Card } from "antd";
// import moment from "moment";
import { useGetNewsQuery } from "../services/NewsApi";
import { useGetCryptosQuery } from "../services/CryptoApi";

const { Text, Title } = Typography;
const { Option } = Select;

const News = ({ simplified }) => {
  const [newsCategory, setNewsCategory] = useState('Cryptocurrency')
  const {data} = useGetCryptosQuery(100)
  const { data: cryptoNews } = useGetNewsQuery({
    newsCategory: newsCategory,
    count: simplified ? 6 : 12,
  });
  console.log(cryptoNews);

  if (!cryptoNews?.value) return "Loading...";

  const demoImage = 'http://coinrevolution.com/wp-content/uploads/2020/06/cryptonews.jpg'

  return (
    <div>
      <Row gutter={[24, 24]}>
        {!simplified &&(
          <Col span={24}>
            <Select
                showSearch
                className="select-news"
                placeholder='Select a Crypto'
                optionFilterProp="children"
                onChange={(value)=>setNewsCategory(value)}
                filterOption={(input, option)=>option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
            >
              <Option value="Cryptocurrency">Cryptocurrency</Option>
              {data?.data?.coins.map((coin)=><Option value={confirm.name}>{coin.name}</Option>)}
            </Select>
          </Col>
        )}
        {cryptoNews.value.map((news, i) => {
          return (
            <Col xs={24} sm={12} lg={8} key={i}>
              <Card hoverable className="news-card">
                <a href={news.url} target="_blank" rel="noreferrer">
                  <div className="news-image-container">
                    <Title className="news-title" level={4}>
                      {news.name}
                    </Title>
                    <img
                      src={news?.image?.thumbnail?.contentUrl || demoImage}
                      alt="news-image"
                      style={{maxWidth:'200px', maxHeight:'100px'}}
                    />
                  </div>
                  <p>
                    {news.description > 100 ? `${news.description.substring(0, 100)}...` : news.description}
                  </p>
                  <div className="provider-container">
                    <div>
                      <Avatar src={news.provider[0]?.image?.thumbnail?.contentUrl || demoImage} alt='news-provider-image' />
                      <Text className="provider-name">{news.provider[0]?.name}</Text>
                    </div>
                    {/* <Text{moment(news.dataePublished).startOf('ss').fromNow()} /> */}
                  </div>
                </a>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};

export default News;
