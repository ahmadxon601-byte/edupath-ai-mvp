"use client";

import CurrentCourseCard from "./CurrentCourseCard";
import StatsCards from "./StatsCards";
import AIRecommendation from "./AIRecommendation";
import RecentActivities from "./RecentActivities";
import styles from "./DashboardPage.module.css";

export default function DashboardPage() {
    return (
        <div className={styles.page}>
            <CurrentCourseCard />
            <StatsCards />
            <AIRecommendation />
            <RecentActivities />
        </div>
    );
}
