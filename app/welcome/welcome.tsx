import { useEffect, useState } from "react";
import { FeaturedNews } from "~/components/FeaturedNews";
// @ts-expect-error - don't want to add declaration file
import { getData } from '../stuff/getData.js'
import type { Article } from "~/stuff/getData";

export function Welcome() {
  const [initialData, setInitialData] = useState({status: 'notset', totalResults: 0, articles: []})
  useEffect(() => {
    const fetchData = async () => {
      const newData = await getData()
      console.log(newData)
      setInitialData(newData)
    }
    fetchData()
  }, [])
  return (
    <main className="">
      <h1>Top Articles: US</h1>
      <div className="articles">
      {initialData && initialData.articles.length > 0 && initialData.articles.map((article: Article) => <FeaturedNews key={article.publishedAt} title={article.title} sourceImageUrl={article.urlToImage} excerpt={article.content} anchorLink={article.url} date={new Date(article.publishedAt).toLocaleDateString('en-EN')} author={article.author} tagName={article.source.name} />)}
      </div>
    </main>
  );
}
