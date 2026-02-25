import React, { useEffect, useState } from "react"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { apiRequest, getApiErrorMessage } from "../services/api"
import { useAuth } from "../state/auth"

type HealthResponse = {
  status?: string
  timestamp?: string
  environment?: string
  uptime?: number
}

export function HomeScreen() {
  const { user, signOut } = useAuth()
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [healthError, setHealthError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const loadHealth = async () => {
      setHealthError(null)
      try {
        const data = await apiRequest<HealthResponse>("/health")
        if (isMounted) setHealth(data)
      } catch (err) {
        if (isMounted) setHealthError(getApiErrorMessage(err))
      }
    }

    loadHealth()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signed in</Text>
      <Text style={styles.subtitle}>
        {user?.firstName ? `${user.firstName} ${user?.lastName || ""}`.trim() : user?.loginId}
      </Text>
      <Text style={styles.meta}>Role: {user?.role}</Text>
      <Text style={styles.meta}>Tenant: {user?.tenantId}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Backend health</Text>
        {health ? (
          <View>
            <Text style={styles.healthLine}>Status: {health.status}</Text>
            {health.environment ? (
              <Text style={styles.healthLine}>Env: {health.environment}</Text>
            ) : null}
            {health.timestamp ? (
              <Text style={styles.healthLine}>Time: {health.timestamp}</Text>
            ) : null}
          </View>
        ) : healthError ? (
          <Text style={styles.error}>{healthError}</Text>
        ) : (
          <Text style={styles.healthLine}>Loading...</Text>
        )}
      </View>

      <Pressable style={styles.button} onPress={signOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f5f6f8"
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#111827"
  },
  subtitle: {
    marginTop: 8,
    fontSize: 18,
    color: "#1f2937"
  },
  meta: {
    marginTop: 4,
    color: "#6b7280"
  },
  card: {
    marginTop: 24,
    padding: 16,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3
  },
  cardTitle: {
    fontWeight: "600",
    marginBottom: 8
  },
  healthLine: {
    color: "#374151",
    marginBottom: 4
  },
  error: {
    color: "#dc2626"
  },
  button: {
    marginTop: 24,
    backgroundColor: "#111827",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center"
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600"
  }
})
