import Layout from "@/components/layout/Layout"
import BlogDetails42 from "@/components/pages/blogDetails42"
export default function Home() {

    return (
        <>
            <Layout breadcrumbAlt={1} date="February 9, 2022" category="Income Tax & Compliance" breadcrumbText="Difference Between Form 15G and 15H – Avoiding TDS on Interest Income">
                <BlogDetails42 />
            </Layout>
        </>
    )
}