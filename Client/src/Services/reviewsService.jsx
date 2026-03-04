import React from 'react'

const APIURL = "http://localhost:3000/api/review"

export const getAllReviews = async (page = 1, token) => {

    try {
        const response = await fetch(`${APIURL}?page=${page}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch review");
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching reviews:", error);
        throw error;
    }
};


export const deleteReview = async (reviewId, token) => {

    try {
        const response = await fetch(`${APIURL}/${reviewId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error("Failed to delete review");
        }

        const data = await response.json()
        return data;

    } catch (error) {
        console.error("Error deleting review:", error);
        throw error;
    }
}