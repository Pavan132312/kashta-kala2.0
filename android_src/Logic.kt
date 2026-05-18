package com.mindmatrix.kashtakala

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import java.text.SimpleDateFormat
import java.util.*

// --- Data Models ---

data class WoodType(
    val name: String,
    val pricePerUnit: Double
)

data class PortfolioItem(
    val id: String = UUID.randomUUID().toString(),
    val clientName: String,
    val furnitureType: String,
    val woodType: String,
    val length: Double,
    val width: Double,
    val height: Double,
    val unit: String,
    val volume: Double,
    val estimatedPrice: Double,
    val date: String = SimpleDateFormat("dd/MM/yyyy", Locale.getDefault()).format(Date())
)

data class FurnitureDesign(
    val id: String = UUID.randomUUID().toString(),
    val name: String,
    val description: String,
    val priceRange: String,
    val category: String
)

// --- ViewModel ---

class FurnitureViewModel : ViewModel() {
    // Constants
    val woodTypes = listOf(
        WoodType("Teak (Sagan)", 2500.0),
        WoodType("Rosewood (Sheesham)", 1800.0),
        WoodType("Oak", 1500.0),
        WoodType("Mahogany", 2000.0),
        WoodType("Sal Wood", 1200.0)
    )

    val categories = listOf(
        "Bed", "Sofa", "Cabinet", "Dining Table", "Chair", "Wardrobe"
    )

    // State
    var portfolioItems by mutableStateOf(listOf<PortfolioItem>())
        private set

    var aiDesigns by mutableStateOf(listOf<FurnitureDesign>())
        private set

    // Portfolio Business Logic
    fun saveEstimate(
        clientName: String,
        type: String,
        wood: String,
        l: Double,
        w: Double,
        h: Double,
        unit: String,
        labor: Double
    ) {
        val volume = calculateVolume(l, w, h, unit)
        val woodPrice = woodTypes.find { it.name == wood }?.pricePerUnit ?: 0.0
        val totalPrice = (volume * woodPrice) + labor

        val newItem = PortfolioItem(
            clientName = clientName,
            furnitureType = type,
            woodType = wood,
            length = l,
            width = w,
            height = h,
            unit = unit,
            volume = volume,
            estimatedPrice = totalPrice
        )
        portfolioItems = listOf(newItem) + portfolioItems
    }

    private fun calculateVolume(l: Double, w: Double, h: Double, unit: String): Double {
        return when (unit) {
            "Inches" -> (l * w * h) / 1728.0
            "CM" -> (l * w * h) / 28317.0
            else -> l * w * h // Feet
        }
    }

    fun deletePortfolioItem(id: String) {
        portfolioItems = portfolioItems.filter { it.id != id }
    }

    // AI Logic (Simulated for Local Android usage)
    fun suggestDesigns(query: String, style: String = "Modern") {
        // In a real app, you would use Google AI SDK for Kotlin here
        val simulatedCategory = categories.firstOrNull { query.contains(it, ignoreCase = true) } ?: "Furniture"
        aiDesigns = listOf(
            FurnitureDesign(name = "$style $query Concept", description = "A creative $style take on $query.", priceRange = "₹15k - ₹25k", category = simulatedCategory),
            FurnitureDesign(name = "Premium $style $query", description = "Elegantly finished $style design with premium wood.", priceRange = "₹40k - ₹60k", category = simulatedCategory),
            FurnitureDesign(name = "Compact $style $query", description = "Space-saving $style solution for modern living.", priceRange = "₹10k - ₹18k", category = simulatedCategory)
        )
    }
}
