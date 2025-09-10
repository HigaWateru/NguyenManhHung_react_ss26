import React, { Suspense } from "react"
import { Spin } from "antd"
import { LoadingOutlined } from '@ant-design/icons'

const LazyLoadComp = React.lazy(() => import("../pages/LazyLoadComp"))

export default function LazyLoadWrapper() {
    return (
        <div className="w-screen h-screen overflow-y-scroll">
            <Suspense fallback={
                <div className="flex items-center justify-center py-20">
                    <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
                </div>
            }><LazyLoadComp /></Suspense>
        </div>
    )
}
