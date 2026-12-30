export default function MaintenancePage() {
    return (
        <main className="min-h-screen flex items-center justify-center px-6">

            <div className="text-center">

                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="lucide lucide-wrench-icon lucide-wrench w-25 h-25 mx-auto my-2 text-gray-600">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
                </svg>

                <h1 className="text-3xl font-bold mb-4 text-gray-600">
                    ประกาศปรับปรุงระบบจัดเก็บข้อมูล
                </h1>

                <p className="text-lg text-gray-600 mb-3">
                    ขณะนี้อยู่ระหว่างการปรับปรุงโครงสร้างฐานข้อมูลและระบบประมวลผลของเว็บไซต์ เพื่อเพิ่มประสิทธิภาพการทำงาน ลดความซับซ้อนในการดูแลรักษา และลดค่าใช้จ่ายในการให้บริการระบบ
                </p>

                <p className="text-lg text-gray-600 mb-3">
                    การปรับปรุงครั้งนี้จะมุ่งเน้นการจัดการข้อมูลให้มีประสิทธิภาพมากขึ้น โดยยังคงให้ความสำคัญกับความถูกต้องของข้อมูล สถิติการเรียกบรรจุ และการประมวลผลข้อมูลในแต่ละตำแหน่งและเขต
                </p>

                <p className="text-lg text-gray-600 mb-3">
                    ทั้งนี้ อาจมีการหยุดให้บริการหรือปรับปรุงข้อมูลบางส่วนเป็นการชั่วคราว ขออภัยในความไม่สะดวก และขอขอบคุณทุกท่านที่ให้การสนับสนุนเว็บไซต์เสมอมา
                </p>
            </div>
        </main>
    );
}