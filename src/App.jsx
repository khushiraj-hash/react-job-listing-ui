import React from 'react'
import Card from './assets/components/Card'


const App = () => {

  const jobs = [
  {
    brand_logo: "https://tse3.mm.bing.net/th/id/OIP._YRByM7l5SCayIje5TRfuwHaHj?rs=1&pid=ImgDetMain&o=7&rm=3",
    company_name: "Google",
    date_posted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Mumbai, India"
  },
  {
    brand_logo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
    company_name: "Meta",
    date_posted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Bangalore, India"
  },
  {
    brand_logo: "https://th.bing.com/th/id/OIP.xUrX3S3mxDhB4X4L5ZlU5QHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    company_name: "Amazon",
    date_posted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Hyderabad, India"
  },
  {
    brand_logo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    company_name: "Apple",
    date_posted: "3 days ago",
    post: "Product Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Mumbai, India"
  },
  {
    brand_logo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    company_name: "Netflix",
    date_posted: "10 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Pune, India"
  },
  {
    brand_logo: "https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png",
    company_name: "Microsoft",
    date_posted: "4 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$88/hr",
    location: "Bangalore, India"
  },
  {
    brand_logo: "https://th.bing.com/th/id/OIP.5njTXrlPKyy5BKKhQBDAsAHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    company_name: "Adobe",
    date_posted: "6 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Noida, India"
  },
  {
    brand_logo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg",
    company_name: "NVIDIA",
    date_posted: "3 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$92/hr",
    location: "Bangalore, India"
  },
  {
    brand_logo: "https://cdn.branch.io/branch-assets/1586032766114-og_image.png",
    company_name: "Uber",
    date_posted: "8 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Mumbai, India"
  },
  {
    brand_logo: "https://tse1.mm.bing.net/th/id/OIP.3Hp8iRmblKVcbBgTSDXfRAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    company_name: "Airbnb",
    date_posted: "10 weeks ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Remote, India"
  }
  ];

  return (
    <div className="parent">
      {jobs.map(function(elem,idx){
        return <div key={idx}> 
        <Card company_name={elem.company_name} 
        post={elem.post} tag1={elem.tag1} 
        tag2={elem.tag2} pay={elem.pay} 
        location={elem.location} 
        date_posted={elem.date_posted}
        logo={elem.brand_logo} />
      </div>})}
    </div>
  )
}

export default App

