import Image from "next/image";

const AboutPage = () => {
    return (
        <div>
            <h2>This is About page</h2>
            <Image alt="daisy ui " src="https://i.ibb.co.com/1t2Df66s/daisy.png" width="600" height="600"></Image>

            <Image alt="sunset" src="https://images.unsplash.com/photo-1496692052106-d37cb66ab80c" width="400" height="200"></Image>
            <Image src="/random.png" alt="next image" width="400" height="200"
            ></Image>
            <Image width="350" height="250" src="/next.jfif" alt=""></Image>
           
        </div>
    );
};

export default AboutPage;