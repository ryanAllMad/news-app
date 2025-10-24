interface FeaturedNewsInterface {
    title: string
    sourceImageUrl: string
    excerpt: string
    anchorLink: string
    date: string
    author: string
    tagName: string
}

export const FeaturedNews: React.FC<FeaturedNewsInterface> = ({title, sourceImageUrl, excerpt, anchorLink, date, author, tagName}) => {
    return (<article className="featured-article">
                <div className="image-wrapper">
                    {sourceImageUrl && <img src={sourceImageUrl} alt={title} width={400} height={300} />}
                </div>
                <div className="content-wrapper">
                    <h2>
                        <a href={anchorLink} >{title}</a>
                    </h2>
                    <div className="article-meta">
                        <p className="source-tag">{tagName}</p>
                        <p className="date-author">{date} * by: {author}</p>
                    </div>
                    <div className="excerpt">
                        <p>{excerpt}</p>
                    </div>
                </div>
            </article>)
}