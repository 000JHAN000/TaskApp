import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl, Alert, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { setConnected, fetchTasksFromDb, syncTasksAPI, toggleTaskStatus, optimisticToggle } from '../store/slices/tasksSlice';
import { setFilter, FilterType } from '../store/slices/filtersSlice';
import { AvatarView } from '../components/AvatarView';

export const DashboardScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status, isConnected, error } = useSelector((state: RootState) => state.tasks);
  const currentFilter = useSelector((state: RootState) => state.filters.currentFilter);

  useEffect(() => {
    dispatch(syncTasksAPI(false)); // Initial sync if empty
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchTasksFromDb()); // Fetch local items when filter changes
  }, [dispatch, currentFilter]);

  const handleToggle = (id: string, currentCompleted: boolean) => {
    dispatch(optimisticToggle({ id, completed: !currentCompleted }));
    dispatch(toggleTaskStatus({ id, completed: !currentCompleted }));
  };

  const onRefresh = async () => {
    let connected = false;
    try {
      const response = await fetch('https://dummyjson.com/test', { method: 'HEAD', headers: { 'Cache-Control': 'no-cache' } });
      connected = response.ok || response.status === 404;
    } catch (e) {
      connected = false;
    }

    dispatch(setConnected(connected));
    if (connected) {
      dispatch(syncTasksAPI(true));
    } else {
      Alert.alert('Sin conexión', 'No se pudo sincronizar las tareas sin red.');
    }
  };

  const FilterButton = ({ type, label }: { type: FilterType, label: string }) => (
    <TouchableOpacity
      style={[styles.filterButton, currentFilter === type && styles.filterButtonActive]}
      onPress={() => dispatch(setFilter(type))}
    >
      <Text style={[styles.filterText, currentFilter === type && styles.filterTextActive]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Tareas</Text>
        <Text style={styles.headerSubtitle}>{items.length} tareas en total</Text>
      </View>

      {!isConnected && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>Modo Offline • Cambios locales</Text>
        </View>
      )}

      <View style={styles.filtersContainer}>
        <FilterButton type="all" label="Todas" />
        <FilterButton type="completed" label="Hechas" />
        <FilterButton type="pending" label="Pendientes" />
      </View>

      {status === 'loading' ? (
        <ActivityIndicator size="large" color="#6366f1" style={styles.loader} />
      ) : status === 'failed' ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Oops! Algo salió mal: {error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => dispatch(syncTasksAPI(false))}>
            <Text style={styles.retryButtonText}>Reintentar sincronización</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={status === 'syncing'} onRefresh={onRefresh} colors={['#6366f1']} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No hay tareas aquí. ¡Buen trabajo!</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity 
              activeOpacity={0.7}
              style={[styles.taskCard, item.completed && styles.taskCardCompleted]}
              onPress={() => handleToggle(item.id, item.completed)}
            >
              <AvatarView name={`User ${item.userId}`} style={styles.avatar} />
              <View style={styles.taskContent}>
                <Text style={[styles.taskTitle, item.completed && styles.taskTitleCompleted]}>
                  {item.todo}
                </Text>
                <Text style={styles.taskUser}>Asignado al Usuario {item.userId}</Text>
              </View>
              <View style={[styles.statusIndicator, item.completed && styles.statusIndicatorCompleted]}>
                {item.completed ? <Text style={styles.statusIcon}>✓</Text> : <View style={styles.pendingDot} />}
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 24, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#1e293b', letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 14, color: '#64748b', marginTop: 4 },
  offlineBanner: { backgroundColor: '#f59e0b', paddingVertical: 8, alignItems: 'center' },
  offlineText: { color: 'white', fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  filtersContainer: { flexDirection: 'row', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  filterButton: { flex: 1, paddingVertical: 10, marginHorizontal: 4, borderRadius: 12, backgroundColor: '#f1f5f9', alignItems: 'center' },
  filterButtonActive: { backgroundColor: '#6366f1' },
  filterText: { color: '#64748b', fontWeight: '600', fontSize: 13 },
  filterTextActive: { color: '#fff' },
  listContent: { padding: 16, paddingBottom: 32 },
  taskCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    padding: 16, 
    marginBottom: 12, 
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2 
  },
  taskCardCompleted: { backgroundColor: '#f8fafc', opacity: 0.8 },
  avatar: { marginRight: 16, width: 44, height: 44, borderRadius: 22 },
  taskContent: { flex: 1 },
  taskTitle: { fontSize: 16, fontWeight: '600', color: '#334155', lineHeight: 22 },
  taskTitleCompleted: { textDecorationLine: 'line-through', color: '#94a3b8' },
  taskUser: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  statusIndicator: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center', marginLeft: 12 },
  statusIndicatorCompleted: { backgroundColor: '#22c55e' },
  statusIcon: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  pendingDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#cbd5e1' },
  loader: { marginTop: 40 },
  emptyContainer: { alignItems: 'center', marginTop: 80 },
  emptyText: { color: '#94a3b8', fontSize: 16, textAlign: 'center' },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  errorText: { color: '#ef4444', textAlign: 'center', marginBottom: 24, fontSize: 15 },
  retryButton: { backgroundColor: '#6366f1', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 16 },
  retryButtonText: { color: '#fff', fontWeight: 'bold' }
});

