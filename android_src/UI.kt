package com.mindmatrix.kashtakala

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel

// --- THEME ---
private val WoodDark = Color(0xFF5D4037)
private val WoodAccent = Color(0xFF8D6E63)
private val WoodLight = Color(0xFFF5F5F0)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            KashtaKalaApp()
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun KashtaKalaApp(viewModel: FurnitureViewModel = viewModel()) {
    var activeTab by remember { mutableStateOf("Home") }

    Scaffold(
        bottomBar = {
            NavigationBar(containerColor = Color.White) {
                listOf("Home", "Catalog", "Estimator", "Work").forEach { tab ->
                    NavigationBarItem(
                        selected = activeTab == tab,
                        onClick = { activeTab = tab },
                        label = { Text(tab) },
                        icon = {
                            Icon(
                                when (tab) {
                                    "Home" -> Icons.Default.Home
                                    "Catalog" -> Icons.Default.List
                                    "Estimator" -> Icons.Default.Build
                                    else -> Icons.Default.Person
                                },
                                contentDescription = null
                            )
                        }
                    )
                }
            }
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(WoodLight)
                .padding(padding)
                .padding(16.dp)
        ) {
            when (activeTab) {
                "Home" -> HomeScreen(onNavigate = { activeTab = it })
                "Catalog" -> CatalogScreen(viewModel)
                "Estimator" -> EstimatorScreen(viewModel)
                "Work" -> WorkScreen(viewModel)
            }
        }
    }
}

@Composable
fun HomeScreen(onNavigate: (String) -> Unit) {
    Column {
        Text("Namaste, Carpenter!", fontSize = 32.sp, fontWeight = FontWeight.Bold, color = WoodDark)
        Text("Ready to craft some modern furniture?", color = WoodAccent)
        
        Spacer(modifier = Modifier.height(24.dp))
        
        Button(
            onClick = { onNavigate("Estimator") },
            modifier = Modifier.fillMaxWidth().height(120.dp),
            colors = ButtonDefaults.buttonColors(containerColor = WoodDark),
            shape = RoundedCornerShape(24.dp)
        ) {
            Column(horizontalAlignment = Alignment.Start, modifier = Modifier.fillMaxWidth()) {
                Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(32.dp))
                Text("New Estimate", fontSize = 20.sp, fontWeight = FontWeight.Bold)
                Text("Calculate wood volume instantly", fontSize = 12.sp)
            }
        }
    }
}

@Composable
fun EstimatorScreen(viewModel: FurnitureViewModel) {
    var clientName by remember { mutableStateOf("") }
    var length by remember { mutableStateOf("") }
    var width by remember { mutableStateOf("") }
    var height by remember { mutableStateOf("") }
    
    LazyColumn(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        item {
            Text("Smart Estimator", fontSize = 24.sp, fontWeight = FontWeight.Bold, color = WoodDark)
            OutlinedTextField(
                value = clientName,
                onValueChange = { clientName = it },
                label = { Text("Client Name") },
                modifier = Modifier.fillMaxWidth()
            )
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedTextField(value = length, onValueChange = { length = it }, label = { Text("L") }, modifier = Modifier.weight(1f))
                OutlinedTextField(value = width, onValueChange = { width = it }, label = { Text("W") }, modifier = Modifier.weight(1f))
                OutlinedTextField(value = height, onValueChange = { height = it }, label = { Text("H") }, modifier = Modifier.weight(1f))
            }
            
            Spacer(modifier = Modifier.height(16.dp))
            
            Button(
                onClick = {
                    viewModel.saveEstimate(clientName, "Bed", "Teak (Sagan)", 
                        length.toDoubleOrNull() ?: 0.0,
                        width.toDoubleOrNull() ?: 0.0,
                        height.toDoubleOrNull() ?: 0.0,
                        "Inches", 1500.0)
                },
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColors(containerColor = WoodDark)
            ) {
                Text("Save Estimate")
            }
        }
    }
}

@Composable
fun CatalogScreen(viewModel: FurnitureViewModel) {
    Column {
        Text("Design Catalog", fontSize = 24.sp, fontWeight = FontWeight.Bold, color = WoodDark)
        Spacer(modifier = Modifier.height(16.dp))
        Button(onClick = { viewModel.suggestDesigns("Seating") }) {
            Text("Suggest Designs with AI")
        }
        LazyColumn(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            items(viewModel.aiDesigns) { design ->
                Card(modifier = Modifier.fillMaxWidth(), shape = RoundedCornerShape(16.dp)) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(design.name, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                        Text(design.description, fontSize = 14.sp)
                        Text(design.priceRange, fontWeight = FontWeight.Bold, color = WoodAccent)
                    }
                }
            }
        }
    }
}

@Composable
fun WorkScreen(viewModel: FurnitureViewModel) {
    Column {
        Text("Work Portfolio", fontSize = 24.sp, fontWeight = FontWeight.Bold, color = WoodDark)
        LazyColumn(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            items(viewModel.portfolioItems) { item ->
                Card(modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(item.clientName, fontWeight = FontWeight.Bold)
                        Text("${item.furnitureType} - ${item.woodType}")
                        Text("Total: ₹${item.estimatedPrice}", fontWeight = FontWeight.Bold, color = WoodDark)
                    }
                }
            }
        }
    }
}
